/* AREMCA - the terrain behind the licences map (js/licences.js), the page's one Kazakhstan map since cycle 10 (the
 * traction funnel drew on it until then). One three.js r128 renderer, one canvas and one set of textures
 * (assets/terrain/, built by tools/make-terrain.mjs from NOAA ETOPO1, NASA Blue Marble and Natural Earth).
 *   - The ground is a patch of a unit sphere over BOUNDS, raised by real elevation (exaggerated), so the camera sees
 *     Kazakhstan as a satellite would, with the Caspian, Balkhash and the mountains in place.
 *   - Each map registers its element. The canvas sits in whichever registered map shows most of itself on screen; the
 *     map it leaves keeps a still copy of its last frame, so two neighbouring sections never hold two WebGL contexts or
 *     two copies of the textures.
 *   - Nothing renders unless a view or a setting changes: there is no loop.
 *   - The renderer is built when a map comes within 1.5 screens and released (GPU memory freed) beyond 3; the decoded
 *     images stay, so coming back is quick. The 4096 colour texture loads only when a map zooms in far enough to need it.
 *   - The drawing buffer's pixel ratio is capped at 1.5 (1 on low-power devices). Where WebGL runs in software (no GPU:
 *     SwiftShader, llvmpipe) every frame is shaded on the CPU, so the ground is drawn at 0.65 and scaled up, without
 *     antialiasing and with the low-power mesh; marks and names are on their own layers and stay sharp.
 *     window.AremcaTerrainOptions = {fullResolution: true} turns that off (tools/make-map-stills.mjs uses it).
 * The grade, the survey sweep, the copper border and the fades are uniforms, so a map changes its look without
 * rebuilding anything. Maps talk to it through window.AremcaTerrain (see the end of this file). */
(function(){
'use strict';
const BOUNDS=[38,34,96,60];                       // west, south, east, north (as tools/make-terrain.mjs)
const EARTH_M=6371000, D2R=Math.PI/180;
const nav=navigator;
const lite=!!((nav.connection&&nav.connection.saveData)||(nav.deviceMemory&&nav.deviceMemory<4)||(nav.hardwareConcurrency&&nav.hardwareConcurrency<4));

// Kazakhstan simplified to 0.3° (Natural Earth): framing
const KZ_OUTLINE='87.3,49.1 85.7,48.4 85.5,47.1 83.0,47.2 82.3,45.5 82.5,45.1 79.9,44.9 80.5,44.7 80.8,43.1 80.1,42.6 80.3,42.2 79.1,42.8 75.2,42.8 74.2,43.3 73.6,43.0 73.5,42.4 71.2,42.7 68.5,40.6 67.9,41.2 66.7,41.2 66.5,42.0 66.0,42.0 66.1,43.0 64.9,43.7 62.0,43.5 58.6,45.6 56.0,45.0 56.0,41.3 54.1,42.3 52.4,41.7 52.7,42.7 51.3,43.2 50.2,44.6 51.6,44.5 51.0,44.9 51.4,45.4 53.3,45.3 52.7,45.6 53.1,46.9 51.2,47.1 49.2,46.3 48.5,46.7 49.0,46.8 48.2,47.7 47.4,47.7 46.5,48.4 47.3,50.3 48.8,49.9 48.6,50.6 50.8,51.8 53.3,51.5 54.5,50.5 54.6,51.0 55.7,50.5 56.5,51.1 58.3,51.1 59.5,50.5 61.4,50.8 61.5,51.4 60.0,52.0 61.0,52.3 60.7,52.7 61.0,53.0 62.1,53.0 61.2,53.3 61.6,53.5 60.9,53.6 61.0,53.9 65.2,54.3 68.9,55.4 70.8,55.3 71.2,54.1 73.7,54.1 73.4,53.4 76.9,54.5 76.5,54.0 77.9,53.3 80.0,50.8 80.7,51.3 81.5,50.7 83.4,51.0 85.2,49.6 86.7,49.8'
  .split(' ').map(p=>p.split(',').map(Number));

// lon 0 faces +z, lon 90°E faces +x, north is +y
function dir(lat,lon){const a=lat*D2R,b=lon*D2R;return[Math.cos(a)*Math.sin(b),Math.sin(a),Math.cos(a)*Math.cos(b)];}
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

/* ---------- shaders ---------- */
const VERT=`
attribute float aH;
uniform float uExag;
varying vec2 vUv;
varying float vDist;
void main(){
  vUv=uv;
  vec3 p=normal*(1.0+aH*uExag);
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  vDist=-mv.z;
  gl_Position=projectionMatrix*mv;
}`;
const FRAG=`
uniform sampler2D tColour,tBorders,tElev;
uniform vec3 uBg,uHaze;
uniform float uReveal,uMono,uNeighbour,uBorder,uOther,uContour,uScanX,uScanW,uScanOn,uLift;
uniform float uFogNear,uFogFar,uDpr;
uniform vec4 uRect,uFeather;   // visible rect in CSS px (x0, y0 from the top, x1, y1) and its feathers (left, right, top, bottom)
uniform vec2 uView;            // canvas size in CSS px
varying vec2 vUv;
varying float vDist;
const vec3 COPPER_HI=vec3(.898,.631,.427), SLATE=vec3(.51,.58,.647);
void main(){
  vec3 c=texture2D(tColour,vUv).rgb;
  vec2 b=texture2D(tBorders,vUv).rg;
  float sdf=(b.r*255.0-128.0)/8.0;           // texels to Kazakhstan's border, inside positive
  float od=b.g*255.0/16.0;                    // texels to any other international border
  float kz=smoothstep(-.75,.75,sdf);
  float lum=dot(c,vec3(.2126,.7152,.0722));
  // neighbours: desaturated, dimmed and cooled towards the section's navy, so Kazakhstan reads by light. The dimming
  // has a soft knee: above .16 a neighbour's brightness rises at a third of the rate, so the pale Ustyurt plateau in
  // Uzbekistan (luminance about .6, between two straight Kazakh border segments) no longer reads as a lighter
  // translucent sheet beside the darker neighbours (audit 2026-11-24; the border mask itself was checked and is clean)
  float nx=lum*.52,ny=nx<.16?nx:.16+(nx-.16)*.35;
  vec3 nb=mix(mix(vec3(lum),c,.32)*.52*(ny/max(nx,1e-4)),uHaze,.3);
  vec3 col=mix(mix(c,nb,uNeighbour),c*(1.0+uLift),kz);
  // the screening grade: luminance from navy to blue-grey inside Kazakhstan, near-night outside
  float t=clamp((lum-.08)/.5,0.0,1.0);
  vec3 mono=mix(mix(uBg*1.25,vec3(.12,.16,.24),t),mix(vec3(.07,.13,.24),vec3(.5,.57,.65),pow(t,1.5)),kz);
  col=mix(col,mono,uMono);
  // the survey sweep, inside Kazakhstan only (a straight front never crosses the neighbours): ground ahead of it waits
  // in shadow; contours flare at the front, then stay faint behind it
  float ahead=uScanOn*smoothstep(uScanX-uScanW*.35,uScanX+uScanW*.35,vUv.x);
  float front=uScanOn*exp(-pow((vUv.x-uScanX)/uScanW,2.0));
  col=mix(col,col*.22+uBg*.5,ahead*kz);
  float e=texture2D(tElev,vUv).r,ci=7000.0*e*e/250.0,fw=max(fwidth(ci),1e-4);   // a contour every 250 m
  float contour=(1.0-smoothstep(.6,1.6,abs(fract(ci-.5)-.5)/fw))*(1.0-smoothstep(.22,.5,fw));
  col+=vec3(.72,.78,.86)*contour*kz*(1.0-ahead)*(uContour*.14+front*.6);
  col+=vec3(.82,.88,.96)*front*kz*.05;
  // Kazakhstan's border: one copper hairline at the zero crossing, its width held in CSS pixels, with no glow
  float d=abs(sdf)/max(fwidth(sdf),1e-4)/uDpr;
  col=mix(col,COPPER_HI,(1.0-smoothstep(.3,1.0,d))*uBorder);
  // other borders, quieter, and kept off Kazakhstan's own line
  float od2=od/max(fwidth(od),1e-4)/uDpr;
  col=mix(col,SLATE,(1.0-smoothstep(.25,.9,od2))*smoothstep(2.0,4.0,abs(sdf))*uOther*.38);
  // aerial perspective
  float haze=smoothstep(uFogNear,uFogFar,vDist);
  col=mix(col,uHaze,haze*.72);
  // fades: the data's own edges, the map's visible rect (so no rectangle ever shows), and the entrance
  float a=smoothstep(0.0,.12,vUv.x)*smoothstep(1.0,.88,vUv.x)*smoothstep(0.0,.16,vUv.y)*smoothstep(1.0,.84,vUv.y);
  vec2 f=vec2(gl_FragCoord.x,uView.y*uDpr-gl_FragCoord.y)/uDpr;
  a*=smoothstep(uRect.x,uRect.x+uFeather.x,f.x)*smoothstep(uRect.z,uRect.z-uFeather.y,f.x)*smoothstep(uRect.y,uRect.y+uFeather.z,f.y)*smoothstep(uRect.w,uRect.w-uFeather.w,f.y);
  a*=1.0-haze*.35;
  a*=uReveal;
  gl_FragColor=vec4(col*a,a);
}`;

/* ---------- loading ---------- */
const T='assets/terrain/';
let engine=null,loading=null,failed=false,images=null,sharp=null;
const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('could not load '+src));document.head.appendChild(s);});
const image=src=>new Promise((ok,no)=>{const i=new Image();i.decoding='async';i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>ok(i));i.onerror=()=>no(new Error('could not load '+src));i.src=src;});
function webgl(){try{const c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')));}catch(e){return false;}}
function load(){
  if(loading)return loading;
  if(!webgl())return loading=Promise.reject(new Error('no WebGL'));
  loading=(images?Promise.resolve(images):Promise.all([
    window.THREE?Promise.resolve():script('js/vendor/three.min.js'),
    image(T+'colour-2048.webp'),image(T+'borders-2048.webp'),image(T+'elevation-2048.webp')
  ]).then(([,colour,borders,elev])=>images={colour,borders,elev})).then(im=>{engine=build(im);return engine;});
  return loading;
}

// WebGL drawn on the CPU (no usable GPU), asked of a throwaway context because antialiasing is chosen at creation
function softwareGL(){
  try{
    const g=document.createElement('canvas').getContext('webgl'),d=g&&g.getExtension('WEBGL_debug_renderer_info');
    const r=d?g.getParameter(d.UNMASKED_RENDERER_WEBGL):'',l=g&&g.getExtension('WEBGL_lose_context');l&&l.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(r);
  }catch(e){return false;}
}

function build(im){
  const THREE=window.THREE,[W,S,E,N]=BOUNDS;
  const software=softwareGL()&&!(window.AremcaTerrainOptions||{}).fullResolution,low=lite||software;
  const renderer=new THREE.WebGLRenderer({antialias:!low,alpha:true,premultipliedAlpha:true,powerPreference:'low-power'});
  const dpr=software?.65:Math.min(devicePixelRatio||1,lite?1:1.5);
  renderer.setPixelRatio(dpr);renderer.setClearColor(0x000000,0);
  const canvas=renderer.domElement;canvas.className='terrain-canvas';canvas.setAttribute('aria-hidden','true');
  const aniso=Math.min(4,renderer.capabilities.getMaxAnisotropy());
  const tex=(img,mip)=>{const t=new THREE.Texture(img);t.minFilter=mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.magFilter=THREE.LinearFilter;
    t.generateMipmaps=mip;t.anisotropy=aniso;t.needsUpdate=true;return t;};

  // heights, read once from the elevation texture (255 * sqrt(h / 7000 m))
  const ec=document.createElement('canvas');ec.width=im.elev.width;ec.height=im.elev.height;
  const ex=ec.getContext('2d',{willReadFrequently:true});ex.drawImage(im.elev,0,0);
  const ew=ec.width,eh=ec.height,rgba=ex.getImageData(0,0,ew,eh).data,ed=new Uint8Array(ew*eh);
  for(let i=0;i<ed.length;i++)ed[i]=rgba[i*4];   // one channel kept, not four
  // metres at a lon/lat, bilinear between texel centres
  function heightAt(lat,lon){
    const fx=clamp((lon-W)/(E-W)*ew-.5,0,ew-1.001),fy=clamp((N-lat)/(N-S)*eh-.5,0,eh-1.001),x=fx|0,y=fy|0,tx=fx-x,ty=fy-y;
    const v=(i,j)=>{const e=ed[(y+j)*ew+x+i]/255;return 7000*e*e;};
    return (v(0,0)*(1-tx)+v(1,0)*tx)*(1-ty)+(v(0,1)*(1-tx)+v(1,1)*tx)*ty;
  }

  // the ground: a sphere patch, 0.125° per segment (0.25° on low-power devices and in software)
  const NX=low?232:464,NY=low?104:208;
  const pos=new Float32Array((NX+1)*(NY+1)*3),uv=new Float32Array((NX+1)*(NY+1)*2),ah=new Float32Array((NX+1)*(NY+1));
  for(let j=0,k=0;j<=NY;j++)for(let i=0;i<=NX;i++,k++){
    const lon=W+(E-W)*i/NX,lat=S+(N-S)*j/NY;
    pos.set(dir(lat,lon),k*3);uv[k*2]=i/NX;uv[k*2+1]=j/NY;ah[k]=heightAt(lat,lon)/EARTH_M;
  }
  const idx=new Uint32Array(NX*NY*6);
  for(let j=0,k=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1;idx.set([a,b,d,a,d,c],k);k+=6;}
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.BufferAttribute(pos,3));
  geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));geo.setAttribute('aH',new THREE.BufferAttribute(ah,1));
  geo.setIndex(new THREE.BufferAttribute(idx,1));

  const U={tColour:{value:tex(sharp&&sharp!=='loading'?sharp:im.colour,true)},tBorders:{value:tex(im.borders,false)},tElev:{value:tex(im.elev,false)},
    uExag:{value:22},uBg:{value:new THREE.Color(0x061426)},uHaze:{value:new THREE.Color(0x0c2235)},
    uReveal:{value:1},uMono:{value:0},uNeighbour:{value:1},uBorder:{value:1},uOther:{value:1},uContour:{value:0},
    uScanX:{value:0},uScanW:{value:.04},uScanOn:{value:0},uLift:{value:.04},uFogNear:{value:1},uFogFar:{value:3},uDpr:{value:dpr},
    uRect:{value:new THREE.Vector4(0,0,1e5,1e5)},uFeather:{value:new THREE.Vector4(1,1,1,1)},uView:{value:new THREE.Vector2(1,1)}};
  const mat=new THREE.ShaderMaterial({uniforms:U,vertexShader:VERT,fragmentShader:FRAG,transparent:true,premultipliedAlpha:true,extensions:{derivatives:true}});
  const mesh=new THREE.Mesh(geo,mat);mesh.frustumCulled=false;
  const scene=new THREE.Scene();scene.add(mesh);
  const camera=new THREE.PerspectiveCamera(28,1,.001,10);

  let host=null,map=null,w=1,h=1,raf=0,dead=false;
  const v3=new THREE.Vector3();
  // view: {lat, lon, dist (Earth radii from the ground point), tilt (degrees from straight down), heading (degrees,
  // 0 looks north)}; the ground point lands at the centre of rect (CSS px of the map), or of the whole map
  function place(view,rect){
    const up=dir(view.lat,view.lon),a=view.lat*D2R,b=view.lon*D2R,t=view.tilt*D2R,hd=(view.heading||0)*D2R;
    const east=[Math.cos(b),0,-Math.sin(b)],north=[-Math.sin(a)*Math.sin(b),Math.cos(a),-Math.sin(a)*Math.cos(b)];
    const fwd=[0,1,2].map(i=>north[i]*Math.cos(hd)+east[i]*Math.sin(hd));
    const g=1+heightAt(view.lat,view.lon)/EARTH_M*U.uExag.value;
    const C=[0,1,2].map(i=>up[i]*g+(up[i]*Math.cos(t)-fwd[i]*Math.sin(t))*view.dist);
    camera.position.set(C[0],C[1],C[2]);
    camera.up.set(...[0,1,2].map(i=>up[i]*Math.sin(t)+fwd[i]*Math.cos(t)));
    camera.lookAt(up[0]*g,up[1]*g,up[2]*g);
    camera.near=Math.max(.0005,view.dist*.05);camera.far=view.dist*3+1.5;
    const r=rect||{x:0,y:0,w,h};
    camera.aspect=w/h;
    camera.setViewOffset(w,h,w/2-(r.x+r.w/2),h/2-(r.y+r.h/2),w,h);
    camera.updateProjectionMatrix();camera.updateMatrixWorld();
    U.uFogNear.value=view.dist*.95;U.uFogFar.value=view.dist*2.4+.25;
  }
  // a lon/lat on the raised ground, in CSS px of the map; null when behind the camera
  function project(lat,lon,lift=0){
    const d=dir(lat,lon),g=1+(heightAt(lat,lon)/EARTH_M)*U.uExag.value+lift;
    v3.set(d[0]*g,d[1]*g,d[2]*g).project(camera);
    if(v3.z>1)return null;
    return{x:(v3.x+1)/2*w,y:(1-v3.y)/2*h};
  }
  // the distance at which the points (lon/lat pairs) fill `frac` of the rect's width and no more than `hfrac` of its height
  function fit(view,pts,rect,frac,hfrac=.86){
    let lo=Math.log(.02),hi=Math.log(6);
    for(let k=0;k<26;k++){
      const m=(lo+hi)/2;place({...view,dist:Math.exp(m)},rect);
      let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
      for(const p of pts){const q=project(p[1],p[0]);if(!q){x0=-1e9;break;}x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);y0=Math.min(y0,q.y);y1=Math.max(y1,q.y);}
      if(Math.max((x1-x0)/(rect.w*frac),(y1-y0)/(rect.h*hfrac))>1)lo=m;else hi=m;
    }
    return Math.exp(hi);
  }
  function size(){
    if(!host)return;
    const nw=Math.max(1,host.clientWidth),nh=Math.max(1,host.clientHeight);
    if(nw!==w||nh!==h||canvas.width!==Math.round(nw*dpr)){w=nw;h=nh;renderer.setSize(w,h,false);}
    U.uView.value.set(w,h);
  }
  function draw(){
    raf=0;if(!host||!map||dead)return;
    size();
    const more=map.frame(api);   // the map sets its view and uniforms; true while something is still moving
    renderer.render(scene,camera);
    if(map.after)map.after(api);
    if(more)raf=requestAnimationFrame(draw);
  }
  function invalidate(){if(!raf&&host&&!dead)raf=requestAnimationFrame(draw);}
  // leave a still copy of the current frame in the map's ghost canvas (drawn in the same task as the render, as
  // the drawing buffer is not preserved)
  function freeze(){
    if(!host||!map)return;
    cancelAnimationFrame(raf);raf=0;
    size();map.frame(api);renderer.render(scene,camera);
    const ghost=host.querySelector('.terrain-ghost');
    if(ghost){ghost.width=canvas.width;ghost.height=canvas.height;ghost.getContext('2d').drawImage(canvas,0,0);ghost.hidden=false;}
    if(map.after)map.after(api);
    if(map.detach)map.detach(api);
  }
  function attach(newHost,newMap){
    if(host===newHost)return;
    freeze();
    host=newHost;map=newMap;
    const ghost=host.querySelector('.terrain-ghost');
    host.insertBefore(canvas,ghost?ghost.nextSibling:host.firstChild);
    size();
    if(map.attach)map.attach(api);
    // the ghost goes once the live canvas has drawn over it
    cancelAnimationFrame(raf);
    raf=requestAnimationFrame(()=>{draw();if(ghost)ghost.hidden=true;});
  }
  function release(){
    freeze();dead=true;
    canvas.remove();
    for(const k of ['tColour','tBorders','tElev'])U[k].value.dispose();
    geo.dispose();mat.dispose();renderer.dispose();renderer.forceContextLoss();
    host=map=null;
  }
  // swap in the sharper colour texture once it is decoded
  function setColour(img){const old=U.tColour.value;U.tColour.value=tex(img,true);old.dispose();invalidate();}
  canvas.addEventListener('webglcontextlost',e=>{if(!dead){e.preventDefault();fail(new Error('WebGL context lost'));}});
  const api={THREE,U,camera,canvas,dpr,lite,software,place,project,fit,heightAt,invalidate,attach,release,setColour,
    get host(){return host;},get size(){return{w,h};},
    owns:el=>host===el,
    info:()=>({memory:renderer.info.memory,render:renderer.info.render,colour:U.tColour.value.image.width,dpr,software,segments:[NX,NY]})};
  return api;
}

/* ---------- the maps ---------- */
// map: {live() true while it wants the terrain, frame(api) set view and uniforms (true while moving), after(api)
// position its overlay, attach/detach(api), fail() fall back to its still}
const maps=[];let ticking=false;
function onScreen(el){const r=el.getBoundingClientRect();return Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,0));}
function gap(el){const r=el.getBoundingClientRect();return (r.bottom<0?-r.bottom:r.top>innerHeight?r.top-innerHeight:0)/innerHeight;}
function arbitrate(){
  ticking=false;
  if(failed)return;
  const live=maps.filter(m=>m.map.live());
  const near=live.length?Math.min(...live.map(m=>gap(m.host))):Infinity;
  if(!engine){if(near<1.5)load().then(arbitrate,fail);return;}
  if(near>3){engine.release();engine=null;loading=null;return;}
  let best=null,bv=0;
  for(const m of live){const v=onScreen(m.host);if(v>bv){bv=v;best=m;}}
  if(best&&!engine.owns(best.host))engine.attach(best.host,best.map);
}
function queue(){if(!ticking){ticking=true;requestAnimationFrame(arbitrate);}}
function fail(err){
  if(failed)return;failed=true;
  if(engine){try{engine.release();}catch(e){}engine=null;}
  if(window.console)console.warn('Terrain unavailable, showing the still maps:',err&&err.message);
  maps.forEach(m=>m.map.fail());
}
function register(host,map){
  maps.push({host,map});
  if(failed)map.fail();else queue();
}
addEventListener('scroll',queue,{passive:true});
addEventListener('resize',()=>{queue();if(engine)engine.invalidate();});
// the 4096 colour texture, when a map's view needs more than 2048 gives
function sharpen(){
  if(sharp||lite||!engine)return;
  sharp='loading';
  image(T+'colour-4096.webp').then(img=>{sharp=img;if(engine)engine.setColour(img);},()=>{sharp=null;});
}

/* ---------- shared tweening ---------- */
const ease={inOut:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out:t=>1-Math.pow(1-t,3)};
// interpolate two views; distance on a log scale so zooms feel even
function mixView(a,b,t){const l=(x,y)=>x+(y-x)*t;
  return{lat:l(a.lat,b.lat),lon:l(a.lon,b.lon),dist:Math.exp(l(Math.log(a.dist),Math.log(b.dist))),tilt:l(a.tilt,b.tilt),heading:l(a.heading||0,b.heading||0)};}

window.AremcaTerrain={BOUNDS,KZ_OUTLINE,lite,register,refresh:queue,sharpen,mixView,ease,dir,clamp,
  // texels per degree of longitude in the colour texture on the GPU now
  get texelsPerDegree(){return (sharp&&sharp!=='loading'?4096:2048)/(BOUNDS[2]-BOUNDS[0]);},
  get engine(){return engine;},get failed(){return failed;}};
})();
