/* AREMCA - interactive Kazakhstan globe (three.js r128 + d3 + topojson)
 * Mounts into #globe. Needs: #labels, #loader inside it.
 * Data files live in assets/globe/ (see README).
 * Tunables are near the top: MIN_ALT / MAX_ALT / HOME_ALT (altitudes in Earth radii),
 * LOGO_SIZE (marker size), GLOW_SECONDS (marker ripple duration), CITIES / AREAS (label lists).
 */
(function(){
const $=s=>document.querySelector(s);
const host=document.getElementById('globe');
const GLOBE_ASSETS='assets/globe/';   // path to the globe data, relative to index.html
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const D2R=Math.PI/180, EARTH_KM=6371;
const MIN_ALT=0.06, MAX_ALT=8, HOME_ALT=2.8, KZ_CENTER=[48.2,67.2];
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;

function ll2v(lat,lon,r=1){const p=(lon+180)*D2R,t=(90-lat)*D2R;return new THREE.Vector3(-r*Math.cos(p)*Math.sin(t),r*Math.cos(t),r*Math.sin(p)*Math.sin(t));}
function v2ll(v){const n=v.clone().normalize();let lon=Math.atan2(n.z,-n.x)/D2R-180;if(lon<-180)lon+=360;return{lat:Math.asin(n.y)/D2R,lon};}

/* ---------- textures ---------- */
function buildBase(W,land,borders,kz){
  const H=W/2,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const proj=d3.geoEquirectangular().scale(W/(2*Math.PI)).translate([W/2,H/2]).precision(.2);
  const path=d3.geoPath(proj,g),k=W/4096;
  const og=g.createLinearGradient(0,0,0,H);
  og.addColorStop(0,'#2a5b80');og.addColorStop(.1,'#17486d');og.addColorStop(.22,'#0f3758');
  og.addColorStop(.5,'#0c2f4f');og.addColorStop(.85,'#0f3555');og.addColorStop(1,'#2b5a7c');
  g.fillStyle=og;g.fillRect(0,0,W,H);
  g.save();g.shadowColor='rgba(80,165,225,.6)';g.shadowBlur=22*k;g.fillStyle='#0a2038';g.beginPath();path(land);g.fill();g.restore();
  // arctic land a touch lighter, like the original
  const lg=g.createLinearGradient(0,0,0,H*.3);lg.addColorStop(0,'#1b4566');lg.addColorStop(1,'#081b30');
  g.fillStyle='#081b30';g.beginPath();path(land);g.fill();
  g.save();g.beginPath();path(land);g.clip();g.fillStyle=lg;g.globalAlpha=.85;g.fillRect(0,0,W,H*.3);g.restore();
  g.strokeStyle='rgba(110,180,230,.10)';g.lineWidth=1*k;g.beginPath();path(d3.geoGraticule10());g.stroke();
  // lift shadow under Kazakhstan
  g.save();g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=16*k;g.shadowOffsetY=5*k;g.fillStyle='#3a3020';g.beginPath();path(kz);g.fill();g.restore();
  return c;
}

const KZB={lon0:46,lon1:88,lat0:40,lat1:56};
let KZ_RINGS=null;   // Kazakhstan border rings [[lon,lat],...] - loaded from assets/globe/kz-border.json
/* logo positions read from the source map (lat, lon) */
let LOGOS=null;      // licence marker positions [[lat,lon],...] - loaded from assets/globe/licence-markers.json
const LOGO_SIZE=.008;
const GLOW_SECONDS=10;
function glowSprite(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
  const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.18,'rgba(225,245,255,.9)');
  gr.addColorStop(.45,'rgba(140,210,255,.25)');gr.addColorStop(1,'rgba(140,210,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
  return new THREE.CanvasTexture(c);}

/* ---------- places ---------- */
const CITIES=[
 // [name, lat, lon, tier] tier 1 always, 2 regional, 3 Kazakhstan detail, 0 Kazakhstan capital-level
 ['Astana',51.17,71.43,0],['Almaty',43.24,76.89,0],
 ['Moscow',55.76,37.62,1],['Istanbul',41.01,28.98,1],['Beijing',39.90,116.40,1],['New Delhi',28.61,77.21,1],['Tehran',35.69,51.39,1],
 ['Cairo',30.04,31.24,1],['Dubai',25.20,55.27,1],['Mumbai',19.08,72.88,1],['Shanghai',31.23,121.47,1],['Karachi',24.86,67.01,1],
 ['Bangkok',13.76,100.50,1],['Riyadh',24.71,46.68,1],['London',51.51,-0.13,1],['Paris',48.86,2.35,1],['Tokyo',35.68,139.69,1],
 ['Tashkent',41.30,69.24,1],
 ['Bishkek',42.87,74.59,2],['Dushanbe',38.56,68.79,2],['Ashgabat',37.96,58.33,2],['Baku',40.41,49.87,2],['Tbilisi',41.72,44.79,2],
 ['Yerevan',40.18,44.51,2],['Ulaanbaatar',47.89,106.91,2],['Urumqi',43.83,87.62,2],['Novosibirsk',55.01,82.93,2],['Omsk',54.99,73.37,2],
 ['Yekaterinburg',56.84,60.61,2],['Kazan',55.80,49.11,2],['Samara',53.20,50.15,2],['Warsaw',52.23,21.01,2],['Stockholm',59.33,18.07,2],
 ['Kyiv',50.45,30.52,2],['Berlin',52.52,13.40,2],['Rome',41.90,12.50,2],['Madrid',40.42,-3.70,2],['Ankara',39.93,32.86,2],
 ['Baghdad',33.32,44.36,2],['Kuwait City',29.38,47.98,2],['Jeddah',21.49,39.19,2],['Amman',31.95,35.93,2],['Kabul',34.56,69.21,2],
 ['Islamabad',33.68,73.05,2],['Lahore',31.55,74.34,2],['Ahmedabad',23.02,72.57,2],['Hyderabad',17.39,78.49,2],['Chennai',13.08,80.27,2],
 ['Kolkata',22.57,88.36,2],['Dhaka',23.81,90.41,2],['Colombo',6.93,79.86,2],['Kathmandu',27.72,85.32,2],["Xi'an",34.34,108.94,2],
 ['Wuhan',30.59,114.31,2],['Chongqing',29.56,106.55,2],['Hong Kong',22.32,114.17,2],['Seoul',37.57,126.98,2],['Hanoi',21.03,105.85,2],
 ['Yangon',16.84,96.17,2],['Addis Ababa',9.03,38.74,2],['Khartoum',15.50,32.56,2],['Samarkand',39.65,66.96,2],['Irkutsk',52.29,104.30,2],
 ['Krasnoyarsk',56.01,92.89,2],
 ['Shymkent',42.32,69.60,3],['Karaganda',49.80,73.10,3],['Aktobe',50.28,57.21,3],['Atyrau',47.11,51.92,3],['Aktau',43.65,51.17,3],
 ['Pavlodar',52.29,76.97,3],['Oskemen',49.95,82.61,3],['Semey',50.41,80.25,3],['Kostanay',53.21,63.63,3],['Petropavl',54.87,69.15,3],
 ['Kyzylorda',44.85,65.51,3],['Taraz',42.90,71.37,3],['Turkistan',43.30,68.27,3],['Oral',51.23,51.37,3],['Zhezkazgan',47.78,67.71,3],
 ['Balkhash',46.85,74.98,3],['Taldykorgan',45.02,78.37,3],['Kokshetau',53.28,69.39,3],['Ekibastuz',51.72,75.32,3],['Baikonur',45.62,63.32,3]
];
const AREAS=[
 ['Russia',61,95,'country'],['Mongolia',46.6,103,'country'],['China',33.5,103,'country'],['India',22,79,'country'],['Iran',32.5,54,'country'],
 ['Pakistan',29.3,69.5,'country'],['Afghanistan',33.8,65.8,'country'],['Uzbekistan',41.6,63.6,'country'],['Turkmenistan',39.1,59.2,'country'],
 ['Kyrgyzstan',41.5,74.8,'country'],['Tajikistan',38.7,71.2,'country'],['Turkey',39,35,'country'],['Saudi Arabia',23.8,45,'country'],
 ['Ukraine',49,31.5,'country'],['Egypt',26.5,30,'country'],['Iraq',33,43.3,'country'],['Oman',20.5,56.5,'country'],['Yemen',15.6,47.5,'country'],
 ['Myanmar',21,96,'country'],['Thailand',15.5,101,'country'],['Ethiopia',8.6,39.5,'country'],['Sudan',14.5,29.5,'country'],
 ['Arabian Sea',15,65,'sea'],['Bay of Bengal',15,88,'sea'],['Caspian Sea',42.3,50.6,'sea'],['Arctic Ocean',80,70,'sea'],['Indian Ocean',-5,75,'sea'],
 ['Kazakhstan',48.6,66.5,'kzname']
];

/* ---------- init ---------- */
function init(){
  const topo=DATA.world;
  const countries=topojson.feature(topo,topo.objects.countries);
  const land=topojson.feature(topo,topo.objects.land);
  const borders=topojson.mesh(topo,topo.objects.countries,(a,b)=>a!==b);
  const kz=countries.features.find(f=>f.id==='398');

  const renderer=new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(host.clientWidth,host.clientHeight);
  host.insertBefore(renderer.domElement,host.firstChild);
  const maxTex=renderer.capabilities.maxTextureSize,aniso=renderer.capabilities.getMaxAnisotropy();
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(40,host.clientWidth/host.clientHeight,.004,600);

  // stars
  {const N=6000,pos=new Float32Array(N*3),col=new Float32Array(N*3);
   const pal=[[.75,.85,1],[1,1,1],[.6,.7,1],[1,.75,.55],[1,.55,.45]];
   for(let i=0;i<N;i++){let x,y,z,l;do{x=Math.random()*2-1;y=Math.random()*2-1;z=Math.random()*2-1;l=x*x+y*y+z*z;}while(l>1||l<.01);
     l=Math.sqrt(l);const r=150+Math.random()*120;pos.set([x/l*r,y/l*r,z/l*r],i*3);
     const p=pal[Math.random()<.82?(Math.random()<.5?0:1):(2+Math.floor(Math.random()*3))],b=.35+Math.random()*.65;col.set([p[0]*b,p[1]*b,p[2]*b],i*3);}
   const gq=new THREE.BufferGeometry();gq.setAttribute('position',new THREE.BufferAttribute(pos,3));gq.setAttribute('color',new THREE.BufferAttribute(col,3));
   var starMat=new THREE.PointsMaterial({size:1.6,sizeAttenuation:false,vertexColors:true,transparent:true,depthWrite:false});
   scene.add(new THREE.Points(gq,starMat));}

  // globe
  const W=(maxTex>=8192&&Math.min(screen.width,screen.height)>600)?8192:4096;
  const baseTex=new THREE.CanvasTexture(buildBase(W,land,borders,kz));baseTex.anisotropy=aniso;
  const globe=new THREE.Mesh(new THREE.SphereGeometry(1,160,80),new THREE.MeshBasicMaterial({map:baseTex}));
  scene.add(globe);

  // Kazakhstan imagery (reprojected to lon/lat, 120 px per degree) with its border mask
  const fitTex=img=>{let src=img;if(img.width>maxTex){const c=document.createElement('canvas');const k=maxTex/img.width;
      c.width=maxTex;c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);src=c;}
    const t=new THREE.Texture(src);t.anisotropy=aniso;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;return t;};
  const kzTex=fitTex(IMG.color),kzMask=fitTex(IMG.mask);
  const kzMesh=new THREE.Mesh(
    new THREE.SphereGeometry(1.0009,320,128,(KZB.lon0+180)*D2R,(KZB.lon1-KZB.lon0)*D2R,(90-KZB.lat1)*D2R,(KZB.lat1-KZB.lat0)*D2R),
    new THREE.MeshBasicMaterial({map:kzTex,alphaMap:kzMask,transparent:true,depthWrite:false}));
  kzMesh.renderOrder=1;scene.add(kzMesh);

  // logos: flat decals lying on the map, revealed as you zoom in
  const logoTex=new THREE.Texture(IMG.logo);logoTex.anisotropy=aniso;logoTex.needsUpdate=true;
  const ringTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
    g.strokeStyle='rgba(255,246,225,1)';g.lineWidth=5;g.beginPath();g.arc(64,64,58,0,Math.PI*2);g.stroke();return new THREE.CanvasTexture(c);})();
  const logos=LOGOS.map(([la,lo],i)=>{
    const p=ll2v(la,lo,1.0016),north=ll2v(la+.05,lo,1.0016).sub(p).normalize();
    const grp=new THREE.Group();grp.position.copy(p);grp.up.copy(north);grp.lookAt(p.clone().multiplyScalar(2));
    const mat=new THREE.MeshBasicMaterial({map:logoTex,transparent:true,depthWrite:false,opacity:0});
    const m=new THREE.Mesh(new THREE.PlaneGeometry(LOGO_SIZE,LOGO_SIZE),mat);m.renderOrder=7;grp.add(m);
    const rmat=new THREE.MeshBasicMaterial({map:ringTex,transparent:true,depthWrite:false,opacity:0,blending:THREE.AdditiveBlending});
    const r=new THREE.Mesh(new THREE.PlaneGeometry(LOGO_SIZE,LOGO_SIZE),rmat);r.renderOrder=8;grp.add(r);
    scene.add(grp);
    return{m,mat,r,rmat,i,shown:0,ripple:-1};
  });

  // geodesic grid
  const gridMat=new THREE.LineBasicMaterial({color:0x6fb8e8,transparent:true,opacity:.07,depthWrite:false});
  const grid=new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.0035,5)),gridMat);
  grid.renderOrder=2;scene.add(grid);

  // coastlines and borders as vector lines so they stay sharp at any zoom
  const vecLines=(geo,r,color,op)=>{const pos=[];
    for(const line of geo.coordinates)for(let i=1;i<line.length;i++){const a=ll2v(line[i-1][1],line[i-1][0],r),b=ll2v(line[i][1],line[i][0],r);pos.push(a.x,a.y,a.z,b.x,b.y,b.z);}
    const gq=new THREE.BufferGeometry();gq.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    const m=new THREE.LineBasicMaterial({color,transparent:true,opacity:op,depthWrite:false});const l=new THREE.LineSegments(gq,m);l.renderOrder=2;scene.add(l);return m;};
  vecLines(topojson.mesh(topo,topo.objects.land),1.0012,0x8fd8ff,.6);
  vecLines(borders,1.0012,0x78c3f0,.38);

  // Kazakhstan glowing outline
  const outMat=new THREE.LineBasicMaterial({color:0xffe2a8,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false});
  for(const ring of KZ_RINGS){
    const pts=ring.map(([lo,la])=>ll2v(la,lo,1.0028));const l=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts),outMat);l.renderOrder=3;scene.add(l);}

  // rim + atmosphere
  const vs=`varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`;
  const rimMat=new THREE.ShaderMaterial({uniforms:{uK:{value:1}},vertexShader:vs,
    fragmentShader:`uniform float uK;varying vec3 vN;varying vec3 vV;void main(){float f=1.-max(dot(vN,vV),0.);float r=pow(f,7.)*1.9+pow(f,2.4)*.16;vec3 c=mix(vec3(.3,.55,.95),vec3(.94,.98,1.),pow(f,5.));gl_FragColor=vec4(c*r*uK,1.);}`,
    blending:THREE.AdditiveBlending,transparent:true,depthWrite:false});
  const rim=new THREE.Mesh(new THREE.SphereGeometry(1.004,128,64),rimMat);rim.renderOrder=4;scene.add(rim);
  const atmoMat=new THREE.ShaderMaterial({uniforms:{uK:{value:1}},vertexShader:vs,
    fragmentShader:`uniform float uK;varying vec3 vN;varying vec3 vV;void main(){float d=clamp(-dot(vN,vV),0.,1.);float i=pow(d,3.2)*uK;gl_FragColor=vec4(vec3(.42,.68,1.)*i,1.);}`,
    side:THREE.BackSide,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false});
  const atmo=new THREE.Mesh(new THREE.SphereGeometry(1.09,96,48),atmoMat);atmo.renderOrder=5;scene.add(atmo);

  // city lights
  const spr=glowSprite();
  function cityPoints(list,color,size){const pts=list.map(c=>ll2v(c[1],c[2],1.003));
    const m=new THREE.PointsMaterial({map:spr,color,size:size*renderer.getPixelRatio(),sizeAttenuation:false,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
    const p=new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts),m);p.renderOrder=6;scene.add(p);return m;}
  const worldDots=cityPoints(CITIES.filter(c=>c[3]===1||c[3]===2),0xffffff,13);
  const kzCapDots=cityPoints(CITIES.filter(c=>c[3]===0),0xffe6b0,17);
  const kzDots=cityPoints(CITIES.filter(c=>c[3]===3),0xffe0a0,11);

  // labels
  const layer=$('#labels'),labels=[];
  for(const[n,la,lo,t]of CITIES){const el=document.createElement('div');el.className='lbl '+(t===0?'kzcap':t===3?'kz':'t'+t);el.textContent=n;layer.appendChild(el);
    labels.push({el,v:ll2v(la,lo,1),tier:t,dy:-140,last:-1});}
  for(const[n,la,lo,k]of AREAS){const el=document.createElement('div');el.className='lbl '+k;el.textContent=k==='kzname'?n.toUpperCase():n;layer.appendChild(el);
    labels.push({el,v:ll2v(la,lo,1),tier:k,dy:-50,last:-1});}

  // controls
  const controls=new THREE.OrbitControls(camera,renderer.domElement);
  controls.enableZoom=false;controls.enablePan=false;controls.enableDamping=true;controls.dampingFactor=.07;
  controls.autoRotateSpeed=.45;controls.minPolarAngle=.05;controls.maxPolarAngle=Math.PI-.05;

  const homeDir=ll2v(KZ_CENTER[0],KZ_CENTER[1]).normalize();
  let alt=MAX_ALT,targetAlt=MAX_ALT,fly=null,fov=40,hinted=false;
  camera.position.copy(ll2v(28,20).normalize().multiplyScalar(1+alt));camera.lookAt(0,0,0);

  function flyTo(dir,toAlt,dur){fly={a:camera.position.clone().normalize(),b:dir.clone(),t:0,dur};targetAlt=toAlt;}
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const setAlt=a=>{targetAlt=clamp(a,MIN_ALT,MAX_ALT);};
  const hideHint=()=>{if(!hinted){hinted=true;$('#hint').style.opacity=0;}};

  controls.addEventListener('start',()=>{fly=null;hideHint();});
  const dom=renderer.domElement;
  dom.addEventListener('wheel',e=>{if(!host.classList.contains('active'))return;e.preventDefault();fly=null;hideHint();
    const dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?400:1);setAlt(targetAlt*Math.exp(clamp(dy,-240,240)*.0016));},{passive:false});
  let pinch=null;const tdist=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
  dom.addEventListener('touchstart',e=>{if(e.touches.length===2){pinch={d0:tdist(e),a0:targetAlt};fly=null;hideHint();}},{passive:true});
  dom.addEventListener('touchmove',e=>{if(pinch&&e.touches.length===2)setAlt(pinch.a0*Math.pow(pinch.d0/tdist(e),1.4));},{passive:true});
  dom.addEventListener('touchend',e=>{if(e.touches.length<2)pinch=null;},{passive:true});

  dom.addEventListener('dblclick',()=>flyTo(homeDir,HOME_ALT,1.8));
  new ResizeObserver(()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);}).observe(host);

  // intro: swing in from deep space onto Kazakhstan
  // the fly-in starts the first time the globe scrolls into view
  let introDone=false,visible=false;
  const startIntro=()=>{if(introDone)return;introDone=true;
    if(reduceMotion){alt=targetAlt=HOME_ALT;camera.position.copy(homeDir.clone().multiplyScalar(1+alt));}else flyTo(homeDir,HOME_ALT,3.2);};
  new IntersectionObserver(es=>{const e=es[es.length-1];visible=e.isIntersecting;if(e.intersectionRatio>=.35)startIntro();},{threshold:[0,.35]}).observe(host);

  const clock=new THREE.Clock(),tmp=new THREE.Vector3(),camDir=new THREE.Vector3();

  function frame(){
    const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
    const rate=fly?2.1:7;alt+=(targetAlt-alt)*(1-Math.exp(-dt*rate));
    if(fly){fly.t+=dt/fly.dur;const k=ease(Math.min(fly.t,1));tmp.copy(fly.a).lerp(fly.b,k).normalize();
      camera.position.copy(tmp);camera.lookAt(0,0,0);if(fly.t>=1)fly=null;}
    else{controls.rotateSpeed=clamp(alt*.42,.03,1);controls.update();}
    camera.position.setLength(1+alt);
    const dist=1+alt;

    // scroll effect: field-of-view kick while the zoom is still travelling
    const kick=clamp(Math.log(alt/targetAlt)*22,-7,12);
    fov+=((40+(reduceMotion?0:kick))-fov)*(1-Math.exp(-dt*9));camera.fov=fov;camera.updateProjectionMatrix();

    atmoMat.uniforms.uK.value=.5+.75*sstep(.15,3,alt);
    rimMat.uniforms.uK.value=.55+.55*sstep(.1,2.2,alt);
    gridMat.opacity=.012+.07*sstep(.3,1.4,alt);
    starMat.opacity=.3+.7*sstep(.15,2,alt);
    const pulse=reduceMotion?.5:.5+.5*Math.sin(t*1.8);
    outMat.opacity=.35+.4*pulse*sstep(.5,2.6,alt);
    kzDots.opacity=sstep(1.5,.9,alt);
    worldDots.opacity=.85;

    // logos pop in one after another as you descend, each with a single ripple
    for(const L of logos){
      const on=reduceMotion?sstep(1.3,1.0,alt):sstep(1.45-L.i*.09,.95-L.i*.09,alt);
      L.shown+=(on-L.shown)*(1-Math.exp(-dt*6));
      const s=L.shown,pop=s<=0?0:1+Math.sin(Math.min(s,1)*Math.PI)*.18;
      L.mat.opacity=s;L.m.scale.setScalar(Math.max(.001,(.55+.45*s)*pop));L.m.visible=s>.005;
      if(on>.6&&L.ripple<0&&!reduceMotion)L.ripple=0;
      if(on<.2)L.ripple=-1;
      if(L.ripple>=0&&L.ripple<GLOW_SECONDS){L.ripple+=dt;
        const q=(L.ripple%1.8)/1.8,fade=1-sstep(GLOW_SECONDS-2,GLOW_SECONDS,L.ripple);
        L.r.visible=true;L.r.scale.setScalar(1+q*1.8);L.rmat.opacity=(1-q)*.7*s*fade;}
      else L.r.visible=false;
    }

    // labels
    camera.updateMatrixWorld();camDir.copy(camera.position).normalize();
    const w=host.clientWidth,h=host.clientHeight,horizon=1/dist;
    for(const L of labels){
      const facing=L.v.dot(camDir);let a=sstep(horizon,horizon+.14,facing);
      if(a>0){const tr=L.tier;
        // all text stays hidden at the starting view and fades in as you scroll closer
        if(tr===0||tr===1)a*=sstep(2.3,1.7,alt);
        else if(tr===2)a*=sstep(1.8,1.2,alt);
        else if(tr===3)a*=sstep(1.4,.85,alt);
        else if(tr==='country'||tr==='sea')a*=.9*sstep(2.3,1.7,alt)*sstep(.12,.35,alt);
        else if(tr==='kzname')a*=sstep(.25,.6,alt)*sstep(2.3,1.7,alt);}
      if(a<.02){if(L.last!==0){L.el.style.visibility='hidden';L.last=0;}continue;}
      tmp.copy(L.v).project(camera);
      const x=(tmp.x+1)*.5*w,y=(1-tmp.y)*.5*h;
      if(L.last===0)L.el.style.visibility='visible';L.last=1;
      L.el.style.opacity=a.toFixed(3);
      L.el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,${L.dy}%)`;
    }

    if(visible)renderer.render(scene,camera);
    requestAnimationFrame(frame);
  }
  $('#loader').classList.add('done');
  requestAnimationFrame(frame);
}
const IMG={},DATA={};
async function boot(){
  const load=src=>{const im=new Image();im.src=GLOBE_ASSETS+src;return im.decode().then(()=>im);};
  const json=src=>fetch(GLOBE_ASSETS+src).then(r=>{if(!r.ok)throw new Error(src+' '+r.status);return r.json();});
  let world,markers;
  [IMG.color,IMG.mask,IMG.logo,world,KZ_RINGS,markers]=await Promise.all([
    load('kz-satellite.jpg'),load('kz-mask.png'),load('licence-marker.png'),
    json('countries-50m.json'),json('kz-border.json'),json('licence-markers.json')]);
  DATA.world=world;
  LOGOS=markers.map(m=>[m.lat,m.lon]);
  init();
}
// build the globe only when its section gets near, so page load and scrolling stay smooth
const bootIO=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){bootIO.disconnect();setTimeout(()=>{boot().catch(err=>{$('#loader p').textContent='COULD NOT START THE GLOBE';console.error(err);});},30);}},{rootMargin:'1200px 0px'});
bootIO.observe(host);
})();
