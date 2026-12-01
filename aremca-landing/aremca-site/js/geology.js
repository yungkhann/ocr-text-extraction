/* AREMCA - the About section's cross-section, "beneath the valley".
 * An illustrative geological section under the hero's ridge (the first .hero-lines trace), drawn as a geologist would:
 * lithology patterns and hairline contacts on night ground. Real rock shows only where light reaches it: a band under
 * the surface, and a drill hole that goes down from the valley to a skarn at the contact of a granite intrusion, its
 * lamp lighting the rock as it goes. Copper marks the target zone, as it marks the sites elsewhere on the page. None of
 * it is survey data, and the page says so.
 * Rock: eight CC0 Poly Haven materials (assets/geology/, built by tools/make-geology.mjs), one image each holding the
 * luminance and the normal's x and y.
 * Scroll: a sticky stage (100svh) under the About text, which scrolls over it, and three captions, which follow the text
 * into one sticky slot and take their turns there while it holds (.geo-track). Beats:
 *   surface   the ridge low in the frame, the About text in the sky above it;
 *   descent   the camera follows the drill bit down, and the rock it is in is named beside it;
 *   contact   the skarn and the granite, the target zone hatched in copper;
 *   section   the camera pulls back to the whole section, its rocks named.
 * Tiers:
 *   - no JS, no WebGL (or no high-precision floats), or a window under 420px tall: the still, the About text and the
 *     three captions, in flow;
 *   - reduced motion, Save-Data or a low-power device: the four settled beats, switched as the captions pass;
 *   - otherwise: the scroll-linked camera.
 * One WebGL context drawing one triangle, only when the scroll position changes; nothing loops. Built within 1.5
 * screens, released (GPU memory freed) beyond 3, or as soon as the licences map comes within 1.5 screens and builds
 * its own. Pixel ratio capped at 1.5 (1 on low-power devices, 0.5 where WebGL
 * runs in software). window.AremcaGeologyOptions = {still: true, base} renders the last beat once, for
 * tools/make-geology.mjs. */
(function(){
'use strict';
const d=document,nav=navigator,opts=window.AremcaGeologyOptions||{};
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const ramp=(p,a,b)=>ease(clamp((p-a)/(b-a)));
const lite=!!((nav.connection&&nav.connection.saveData)||(nav.deviceMemory&&nav.deviceMemory<4)||(nav.hardwareConcurrency&&nav.hardwareConcurrency<4));

/* ---------- the section, in metres: x along it (0-3000), y elevation ---------- */
const W=3000;
// the hero's first ridge line, its 101 points (viewBox y 326-774) as elevations of 1000-380 m, as a cosine series
const RIDGE=[377,390,402,412,419,428,441,454,462,471,477,484,492,512,535,539,542,546,544,549,554,559,561,564,572,577,585,597,612,618,627,641,651,662,658,657,657,661,663,664,669,669,666,665,673,683,689,688,687,689,689,691,693,695,696,699,705,711,719,725,734,742,752,759,764,769,774,771,765,750,731,722,713,710,696,682,657,637,624,597,574,569,550,547,514,510,493,466,466,450,441,434,429,406,411,397,373,360,361,328,326];
const NC=24,COEF=(()=>{
  const e=RIDGE.map(y=>1000-(y-326)/(774-326)*620),n=e.length-1,c=[];
  for(let k=0;k<NC;k++){let s=0;for(let i=0;i<=n;i++)s+=(i===0||i===n?.5:1)*e[i]*Math.cos(k*Math.PI*i/n);c.push(s*(k?2:1)/n);}
  return c;
})();
const surface=x=>{let s=0;for(let k=0;k<NC;k++)s+=COEF[k]*Math.cos(k*Math.PI*x/W);return s;};
// eleven units, top down, then everything below; kinds: 0 sandstone, 1 siltstone, 2 shale, 3 limestone (4 is granite)
const B=[530,460,300,210,80,20,-180,-320,-490,-610,-830];
const KIND=[0,1,0,2,3,1,0,2,3,2,0,2];
const ROCK=['Sandstone','Siltstone','Shale','Limestone','Granite'];
const dome=x=>170*Math.exp(-(((x-2350)/620)**2));
const faultX=y=>{const u=560-y;return 1960-u*.47-u*u*.00006;};
const bedShift=(x,y)=>.11*(x-1500)+dome(x)-(x<faultX(y)?150:0);
const intrTop=x=>{const q=x-2350;return -120-(q<0?.0017:.0026)*q*q+70*Math.exp(-(((x-2105)/45)**2));};
const unitAt=(x,y)=>{for(let i=0;i<11;i++)if(y>B[i]+bedShift(x,y))return i;return 11;};
function rockAt(x,y){
  if(surface(x)-y<30)return'Weathered cover';
  const it=intrTop(x);if(y<it)return'Granite';
  const k=KIND[unitAt(x,y)];return k===3&&y-it<110?'Skarn':ROCK[k];
}
// the hole: from the valley floor to just past the contact
const H0=[1990,surface(1990)],H1=[2150,-205];
const bitAt=b=>[H0[0]+(H1[0]-H0[0])*b,H0[1]+(H1[1]-H0[1])*b];

/* ---------- shaders ---------- */
const VERT='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FRAG=`#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 uRes;
uniform vec3 uCam;      // centre x, y (m), metres per device pixel
uniform float uDpr;
uniform vec4 uC[6];
uniform vec4 uHole;     // collar x, y; end x, y
uniform float uBit,uPool,uCore,uBand,uTarget,uMin;
uniform sampler2D tSand,tSilt,tLime,tShale,tGran,tSkarn,tSoil,tCrack;
const float W=3000.,PI=3.14159265;
float surf0(float x){
  float s=0.;
  for(int i=0;i<6;i++){vec4 c=uC[i];float k=float(i*4);
    s+=c.x*cos(k*PI*x/W)+c.y*cos((k+1.)*PI*x/W)+c.z*cos((k+2.)*PI*x/W)+c.w*cos((k+3.)*PI*x/W);}
  return s;
}
// value noise along x: it depends on position only, so contacts hold still while the camera zooms
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float vn(float x){float i=floor(x),f=fract(x);return mix(h11(i),h11(i+1.),f*f*(3.-2.*f))-.5;}
float dome(float x){return 170.*exp(-pow((x-2350.)/620.,2.));}
float faultX(float y){float u=560.-y;return 1960.-u*.47-u*u*.00006;}
float bedShift(float x,float y){return .11*(x-1500.)+dome(x)-(x<faultX(y)?150.:0.);}
float intrTop(float x){float q=x-2350.;
  return -120.-(q<0.?.0017:.0026)*q*q+70.*exp(-pow((x-2105.)/45.,2.))+60.*vn(x/260.+4.1)+22.*vn(x/85.+9.3)+7.*vn(x/27.+2.2);}
vec3 samp(sampler2D t,vec2 p,float tile,float ang,vec2 off,float stretch){
  float c=cos(ang),s=sin(ang);vec2 q=vec2(c*p.x+s*p.y,-s*p.x+c*p.y);q.x/=stretch;q=q/tile+off;
  vec3 v=texture2D(t,q).rgb;
  vec2 n=v.gb*2.-1.;n=vec2(c*n.x-s*n.y,s*n.x+c*n.y);
  return vec3(v.r,n);
}
// lithology patterns in cell space, antialiased by their derivatives
// (a zero-width smoothstep is undefined in GLSL, so the edge never collapses below a hair)
float hl(float d,float w){float f=max(fwidth(d),1e-5);return 1.-smoothstep(w-f,w+f,abs(d));}
float pDots(vec2 q){vec2 c=q;c.x+=.5*floor(c.y);return hl(length(fract(c)-.5),.075);}
float pDash(vec2 q){vec2 c=q*vec2(1.,2.);c.x+=.5*floor(c.y);vec2 g=fract(c)-.5;return hl(g.y,.035)*(1.-smoothstep(.22,.26,abs(g.x)));}
float pBrick(vec2 q){vec2 c=q*vec2(.7,1.4);float row=hl(fract(c.y)-.5,.03);vec2 e=c;e.x+=.5*floor(e.y);return max(row,hl(fract(e.x)-.5,.015)*(1.-row));}
float pSilt(vec2 q){vec2 c=q*vec2(1.,1.6);c.x+=.5*floor(c.y);vec2 g=fract(c)-.5;
  return max(hl(g.y,.035)*(1.-smoothstep(.12,.16,abs(g.x+.18))),1.-smoothstep(.045,.075,length(g-vec2(.24,0.))));}
float pCross(vec2 q){vec2 c=q*.8;vec2 id=floor(c);vec2 g=fract(c)-.5;
  float h=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453);g+=vec2(h-.5,fract(h*7.13)-.5)*.35;
  return max(hl(g.x,.03)*(1.-smoothstep(.1,.13,abs(g.y))),hl(g.y,.03)*(1.-smoothstep(.1,.13,abs(g.x))));}
float pattern(int k,vec2 q){if(k==0)return pDots(q);if(k==1)return pSilt(q);if(k==2)return pDash(q);if(k==3)return pBrick(q);return pCross(q);}
void main(){
  vec2 fc=gl_FragCoord.xy;
  vec2 P=vec2(uCam.x+(fc.x-uRes.x*.5)*uCam.z,uCam.y+(fc.y-uRes.y*.5)*uCam.z);
  float px=uCam.z*uDpr,aa=uCam.z*1.1;   // metres per CSS pixel; half a device pixel, about
  float s=surf0(P.x)+18.*vn(P.x/520.+.44)+6.*vn(P.x/90.+.71);
  float dip=atan(.11),sh=bedShift(P.x,P.y);
  // units: the last boundary above the point wins
  float Bd[11];
  Bd[0]=530.;Bd[1]=460.;Bd[2]=300.;Bd[3]=210.;Bd[4]=80.;Bd[5]=20.;Bd[6]=-180.;Bd[7]=-320.;Bd[8]=-490.;Bd[9]=-610.;Bd[10]=-830.;
  int kind=2;float tone=0.,contact=0.,yb;int unit=11;
  #define UNIT(i,K,T) yb=Bd[i]+sh+22.*vn(P.x/1400.+float(i)*.37)+7.*vn(P.x/260.+float(i)*1.29);if(P.y>yb){kind=K;tone=T;unit=i;}contact=max(contact,1.-smoothstep(.5,1.4,abs(P.y-yb)/px));
  UNIT(10,0,.05) UNIT(9,2,.0) UNIT(8,3,.09) UNIT(7,2,.01) UNIT(6,0,.06) UNIT(5,1,.03) UNIT(4,3,.10) UNIT(3,2,.02) UNIT(2,0,.07) UNIT(1,1,.04) UNIT(0,0,.08)
  float isLime=(unit==8||unit==4)?1.:0.;
  float fd=(P.x-faultX(P.y))*.9;
  float fault=1.-smoothstep(.5,1.4,abs(fd)/px);
  float it=intrTop(P.x),slope=.004*abs(P.x-2350.);
  float din=(it-P.y)/sqrt(1.+slope*slope);   // metres inside the granite (negative: above it)
  float inI=step(0.,din);
  if(inI>0.){kind=4;tone=.12;}
  float icon=1.-smoothstep(.6,1.6,abs(din)/px);
  float sk=isLime*(1.-smoothstep(60.,150.+40.*vn(P.y/200.+.3),-din))*(1.-inI);
  // ---------- the drawing: night fills, patterns, contacts ----------
  vec3 sky=vec3(.0235,.0784,.2);
  vec3 col=vec3(.03,.094,.235)*(1.+tone*2.)+vec3(0.,.005,.012)*tone*10.;
  // a pattern cell of 13-26 CSS px, along the bedding; two scales blended, so it never swims while zooming
  float lv=log2(px/.9),k=floor(lv),f=lv-k;
  float ang=kind==4?0.:-dip,ca=cos(ang),sa=sin(ang);
  vec2 R=vec2(ca*P.x+sa*P.y,-sa*P.x+ca*P.y);
  float c1=11.7*exp2(k);
  float pat=mix(pattern(kind,R/c1),pattern(kind,R/(2.*c1)),f);
  vec3 ink=vec3(.66,.74,.86);
  col+=ink*pat*.2;
  col+=ink*max(contact,icon)*.36;
  col+=ink*fault*.55;
  // the target zone, hatched in copper (drawn over the rock too, below)
  float hatch=hl(fract((P.x+P.y)/(9.*px))-.5,.09);
  float edge=hl(sk-.5,0.);
  vec3 cu=vec3(.78,.47,.27);
  // ---------- rock, where light reaches ----------
  vec2 h0=uHole.xy,h1=uHole.zw,hd=h1-h0;float hlen=length(hd);vec2 hu=hd/hlen;
  float along=dot(P-h0,hu);
  vec2 bit=h0+hu*hlen*uBit;
  // once at the target, the light settles a little up the hole, on the skarn rather than the granite below it
  vec2 lamp=bit-hu*45.*uTarget;
  float dc=length(P-(h0+hu*clamp(along,0.,hlen*uBit)));
  // the hole is lit from the bit: the lit rock narrows and dims towards the collar, so it reads as a borehole
  float tb=clamp(along/max(hlen*uBit,1.),0.,1.),cw=uCore*(.4+.6*tb);
  float core=uCore>0.?(1.-smoothstep(cw*.55,cw,dc))*step(-20.,along)*(.3+.7*tb):0.;
  float rp=length(P-lamp)/max(uPool,1.);
  float pool=uPool>0.?1./(1.+rp*rp*3.)*(1.-smoothstep(.9,1.6,rp)):0.;
  float band=uBand*(1.-smoothstep(0.,uBand,s-P.y));
  float reveal=clamp(max(max(core,pool),band),0.,1.);
  if(reveal>.003){
    vec3 T,D,L;
    if(kind==0){T=samp(tSand,P,270.,-dip,vec2(.13,.71),1.5);D=vec3(.17,.15,.13);L=vec3(.68,.61,.52);}
    else if(kind==1){T=samp(tSilt,P,330.,-dip,vec2(.4,.2),1.3);D=vec3(.12,.12,.12);L=vec3(.51,.48,.45);}
    else if(kind==3){T=samp(tLime,P,230.,1.5708-dip,vec2(.7,.33),1.);D=vec3(.28,.28,.29);L=vec3(.82,.80,.76);}
    else if(kind==4){T=samp(tGran,P,190.,.6,vec2(0.),1.);D=vec3(.24,.21,.21);L=vec3(.82,.77,.73);}
    else{T=samp(tShale,P,250.,-dip,vec2(.21,.9),1.6);D=vec3(.06,.07,.09);L=vec3(.36,.37,.40);}
    vec3 rc=mix(D,L,T.x);
    rc*=1.-.3*(1.-smoothstep(0.,170.,-din))*(1.-inI)*(1.-sk);      // the baked aureole
    if(sk>0.){vec3 S=samp(tSkarn,P,170.,.4,vec2(.5),1.);rc=mix(rc,mix(vec3(.09,.09,.08),vec3(.44,.40,.33),S.x),sk);T=mix(T,S,sk);}
    float depth=s-P.y,cover=22.+26.*smoothstep(1650.,1900.,P.x)*(1.-smoothstep(2030.,2200.,P.x));
    float cw=1.-smoothstep(-aa,aa,depth-cover);
    if(cw>0.){vec3 S=samp(tSoil,P,110.,0.,vec2(0.),1.);rc=mix(rc,mix(vec3(.12,.10,.09),vec3(.48,.42,.36),S.x),cw);T=mix(T,S,cw);}
    rc*=1.-.4*max(contact,icon);
    // sulphide grains in the skarn, veinlets along fractures in the roof of the granite
    float roof=smoothstep(-240.,-40.,din)*(1.-smoothstep(-40.,10.,din))*(1.-smoothstep(260.,420.,abs(P.x-2350.)));
    float vein=roof>0.?(1.-smoothstep(.08,.2,samp(tCrack,P,150.,.9,vec2(.3,.6),1.).x))*roof:0.;
    float grain=smoothstep(.58,.86,T.x)*sk;
    float met=max(grain*.8,vein*.7)*uMin;
    // a lamp at the bit, and a soft raking light from the upper left
    vec3 N=normalize(vec3(T.yz*1.25,1.));
    vec3 Ld=normalize(vec3(lamp+vec2(-60.,90.),160.)-vec3(P,0.));
    float light=.35+.75*max(dot(N,Ld),0.)+.25*max(dot(N,normalize(vec3(-.66,.52,.42))),0.);
    vec3 c=rc*light;
    float sp=pow(max(dot(N,normalize(Ld+vec3(0.,0.,1.))),0.),28.);
    c=mix(c,vec3(.70,.50,.30)*(.25+.6*light)+vec3(.9,.66,.42)*sp*.9,met);
    float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,.8);
    col=mix(col,c,reveal);
  }
  col=mix(col,col*.8+cu*(.1+.32*hatch),sk*uTarget*(1.-.45*reveal));
  col+=cu*edge*uTarget;
  // the surface, the strongest line; the sky above it
  float a=1.-smoothstep(-aa,aa,P.y-s);
  col=mix(sky,col,a);
  col+=vec3(.86,.9,.95)*(1.-smoothstep(.6,1.6,abs(P.y-s)/px))*.85;
  // the hole: a fine copper line, brighter where drilled
  float dl=abs((P.x-h0.x)*hu.y-(P.y-h0.y)*hu.x);
  float hole=(1.-smoothstep(.4,1.3,dl/px))*step(0.,along)*step(along,hlen);
  col+=vec3(.9,.66,.44)*hole*mix(.22,.95,step(along,hlen*uBit))*a;
  col+=(fract(sin(dot(fc,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  gl_FragColor=vec4(col,1.);
}`;

/* ---------- the renderer ---------- */
const TEX=['sandstone','siltstone','limestone','shale','intrusion','skarn','soil','fracture'];
const UNI=['tSand','tSilt','tLime','tShale','tGran','tSkarn','tSoil','tCrack'];
const BASE=opts.base||'assets/geology/',INLINE=window.AREMCA_INLINE||{};
const images={};
function loadImages(onEach){
  return Promise.all(TEX.map(n=>images[n]?Promise.resolve():new Promise((ok,no)=>{
    const i=new Image(),src=BASE+n+'.webp';i.decoding='async';
    i.onload=()=>{images[n]=i;onEach&&onEach();ok();};i.onerror=()=>no(new Error('no '+src));i.src=INLINE[src]||src;
  })));
}
function probe(){
  try{
    const g=d.createElement('canvas').getContext('webgl'),ok=!!g&&!!g.getExtension('OES_standard_derivatives')&&
      g.getShaderPrecisionFormat(g.FRAGMENT_SHADER,g.HIGH_FLOAT).precision>=23;
    const dbg=g&&g.getExtension('WEBGL_debug_renderer_info'),r=dbg?g.getParameter(dbg.UNMASKED_RENDERER_WEBGL):'';
    const lose=g&&g.getExtension('WEBGL_lose_context');lose&&lose.loseContext();
    return{ok,software:/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(r)};
  }catch(e){return{ok:false};}
}
function build(canvas,onLost){
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'low-power',preserveDrawingBuffer:!!opts.still});
  if(!gl||!gl.getExtension('OES_standard_derivatives'))throw new Error('no WebGL');
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VERT));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const U={};['uRes','uCam','uDpr','uC','uHole','uBit','uPool','uCore','uBand','uTarget','uMin',...UNI].forEach(n=>U[n]=gl.getUniformLocation(pr,n));
  // until a rock image arrives its unit is flat mid-grey
  const tex=UNI.map((n,i)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array([128,128,128]));gl.uniform1i(U[n],i);return t;});
  const filled=new Set();
  function upload(){TEX.forEach((n,i)=>{if(filled.has(n)||!images[n])return;filled.add(n);
    gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex[i]);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,images[n]);gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);});}
  gl.uniform4fv(U.uC,new Float32Array(COEF));
  gl.uniform4f(U.uHole,H0[0],H0[1],H1[0],H1[1]);
  let dead=false;
  canvas.addEventListener('webglcontextlost',e=>{if(!dead){e.preventDefault();dead=true;onLost&&onLost();}});
  return{
    draw(v,s,dpr){
      if(dead)return;upload();
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.uniform2f(U.uRes,canvas.width,canvas.height);gl.uniform1f(U.uDpr,dpr);
      gl.uniform3f(U.uCam,v.x,v.y,v.m/dpr);
      gl.uniform1f(U.uBit,s.bit);gl.uniform1f(U.uPool,s.pool);gl.uniform1f(U.uCore,s.core);gl.uniform1f(U.uBand,s.band);
      gl.uniform1f(U.uTarget,s.target);gl.uniform1f(U.uMin,s.min);
      gl.drawArrays(gl.TRIANGLES,0,3);
    },
    dispose(){if(dead)return;dead=true;tex.forEach(t=>gl.deleteTexture(t));gl.deleteBuffer(buf);gl.deleteProgram(pr);
      const l=gl.getExtension('WEBGL_lose_context');l&&l.loseContext();}
  };
}

/* ---------- views: a camera is a centre (x, y in metres) and metres per CSS pixel ---------- */
// the point P seen at screen point S of a stage w x h
const look=(P,S,m,w,h)=>({x:P[0]-(S[0]-w/2)*m,y:P[1]+(S[1]-h/2)*m,m});
const toScreen=(v,X,Y,w,h)=>[(X-v.x)/v.m+w/2,h/2-(Y-v.y)/v.m];
const mixView=(a,b,t)=>t<=0?a:t>=1?b:{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,m:Math.exp(Math.log(a.m)+(Math.log(b.m)-Math.log(a.m))*t)};
// a box of the section [x0, x1, y0, y1] fitted into a screen rect, centred
function fit(box,r,w,h,margin=1){
  const m=Math.max((box[1]-box[0])/r.w,(box[3]-box[2])/r.h)*margin;
  return look([(box[0]+box[1])/2,(box[2]+box[3])/2],[r.x+r.w/2,r.y+r.h/2],m,w,h);
}

/* ---------- the score: what each scroll position shows ---------- */
// the beats settle around the captions: 01 at 1/3 of the score, 02 at 2/3, 03 at the end
const HOLD=[0,.36,.62,1];
const SWITCH=[.17,.5,.8];
const beatAt=p=>p<SWITCH[0]?0:p<SWITCH[1]?1:p<SWITCH[2]?2:3;
// The track is read through where the captions actually are (C1, C2: see layout), so the beats follow the page's
// geometry at every size instead of assuming it. The opening holds to h0 (see openingHold) and the descent catches
// up by caption 01.
let C1=1/3,C2=2/3;
const warp=(p,h0)=>p>=C2?2/3+(p-C2)/(1-C2)/3:p>=C1?1/3+(p-C1)/(C2-C1)/3:p<h0?.05*p/h0:.05+(p-h0)/(C1-h0)*(1/3-.05);
function score(p){
  const dive=ramp(p,.05,.22),bit=ramp(p,.13,.5),back=ramp(p,.72,.94);
  return{dive,bitP:bit,back,
    bit:Math.max(bit,back),                      // in the stepped tier the section shows the hole drilled
    pool:175*dive+60*ramp(p,.46,.56)-150*back,
    core:32*dive-14*back,
    band:70-25*back,
    target:ramp(p,.46,.6),
    min:ramp(p,.48,.62),
    scrim:ramp(p,.1,.2),
    bitLabel:ramp(p,.17,.21)*(1-ramp(p,.46,.5)),
    contact:ramp(p,.5,.58),
    named:ramp(p,.8,.92)};
}

/* ---------- labels ---------- */
// rocks named in the section, each once, at the left of the frame, where their unit is thick enough to hold a name;
// the ground is read across the whole name (k: how much larger a name is than at full size, as the stills are shown
// smaller than they are rendered), so none crosses the surface
function unitLabels(v,r,w,h,k=1){
  const sx=r.x+20,X=v.x+(sx-w/2)*v.m,out={};
  const s=Math.min(surface(X),surface(X+40*k*v.m),surface(X+80*k*v.m));
  for(let i=0;i<11;i++){
    const name=ROCK[KIND[i]].toLowerCase();if(out[name])continue;
    const top=Math.min(s,i?B[i-1]+bedShift(X,B[i-1]):s),bot=B[i]+bedShift(X,B[i]);
    if(top<=bot||(top-bot)/v.m<20)continue;
    const y=toScreen(v,X,(top+bot)/2,w,h)[1];
    if(y<r.y+12||y>r.y+r.h-12)continue;
    out[name]=[sx,y];
  }
  return out;
}
// fixed anchors (metres) and which side of the point the name sits
const ANCHOR={skarn:[2128,-140,'l'],granite:[2335,-330,'c'],fault:[0,150,'r'],hole:[1990,0,'r']};
function anchorAt(key){
  const a=ANCHOR[key];if(key==='fault')return[faultX(a[1])+14,a[1],a[2]];
  if(key==='hole'){const P=bitAt(.4);return[P[0],P[1],a[2]];}      // beside the hole, under the ground
  return a;
}

/* ---------- still mode (tools/make-geology.mjs) ---------- */
if(opts.still){
  const canvas=d.querySelector('canvas[data-geology-still]');
  const w=innerWidth,h=innerHeight,dpr=devicePixelRatio||1;
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  // wide: the whole section across; tall (phones): the eastern half, the hole, the fault and the granite
  const tall=h>w,x0=tall?1450:0,x1=tall?2950:W,m=(x1-x0)/w;
  const v={x:(x0+x1)/2,y:1070-h/2*m,m};
  const s={...score(1),bit:1};
  loadImages().then(()=>{
    const e=build(canvas);e.draw(v,s,dpr);
    // the names at their largest against the still: the tall one is shown from 320px wide, the wide one from 600px
    const r={x:0,y:0,w,h},pos=unitLabels(v,r,w,h,tall?w/320:w/600);
    for(const k of Object.keys(ANCHOR)){const a=anchorAt(k);pos[k]=toScreen(v,a[0],a[1],w,h);}
    const pct={};for(const k in pos)pct[k]=[+(pos[k][0]/w*100).toFixed(2),+(pos[k][1]/h*100).toFixed(2)];
    window.AremcaGeologyLabels=pct;window.AremcaGeologyStill='ready';
  });
  return;
}

/* ---------- the page ---------- */
const geo=d.getElementById('geo');
if(!geo)return;
const stage=geo.querySelector('.geo-stage'),plate=geo.querySelector('.geo-plate');
let canvas=geo.querySelector('.geo-canvas');
const still=geo.querySelector('.geo-still')?geo.querySelector('.geo-still').closest('picture'):null;
const text=d.getElementById('aboutText'),track=geo.querySelector('.geo-track'),steps=[...geo.querySelectorAll('.geo-step')],cards=[...geo.querySelectorAll('.geo-card')];
const labels={};geo.querySelectorAll('.geo-labels li').forEach(li=>labels[li.dataset.label]=li);
const scaleEl=geo.querySelector('.geo-scale'),scaleBar=scaleEl&&scaleEl.querySelector('i'),scaleText=scaleEl&&scaleEl.querySelector('span');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const caps=probe(),stepped=reduce||lite;
const dprCap=caps.software&&!opts.fullResolution?.5:Math.min(devicePixelRatio||1,lite?1:1.5);
let failed=!caps.ok,active=null,engine=null,loading=null;
let w=0,h=0,dpr=1,K0,K1a,K2,K3,focus,wide=false,target=0,cur=-1,shown=-1,raf=0,hold0=.05,room=0;

// On narrow screens the captions settle in a band at the stage's foot: the room above the tallest of them, under the
// header, is where the drawing is framed (a static caption is about 18px shorter than a settled one)
function captionRoom(){
  const hdr=parseFloat(getComputedStyle(d.documentElement).getPropertyValue('--hdr'))||76;
  return innerHeight-Math.max(64,.12*innerHeight)-Math.max(0,...cards.map(c=>c.offsetHeight))-(active?0:18)-hdr;
}
function layout(){
  // a narrow window with under 200px above the captions (the 200% zoom of a laptop, for one) shows the still layout
  const ok=!failed&&innerHeight>=420&&innerWidth>=300&&(innerWidth>=900||captionRoom()>=200);
  if(ok!==active){
    active=ok;geo.classList.toggle('geo-on',active);geo.classList.toggle('geo-static',!active);
    if(still){if(active)still.remove();else if(!still.isConnected)plate.insertBefore(still,plate.firstChild);}
    canvas.hidden=!active;
    // back to the static names: a label with no place on the still (the bit's) must lose its emptied style attribute,
    // which would otherwise show it
    if(!active){Object.values(labels).forEach(li=>{li.style.opacity='';li.style.transform='';if(!li.getAttribute('style'))li.removeAttribute('style');});release();}
  }
  if(!active)return;
  const r=stage.getBoundingClientRect();
  w=r.width;h=r.height;dpr=dprCap;
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
  wide=w>=900;
  const hdr=parseFloat(getComputedStyle(d.documentElement).getPropertyValue('--hdr'))||76;
  // the drawing's focus: right of the captions on wide screens, above them on narrow ones
  room=wide?h-hdr:captionRoom()-12;
  focus=wide?{x:w*.4,y:hdr,w:w*.6-24,h:h-hdr-24}:{x:0,y:hdr,w,h:Math.min(h*.56-hdr*.4,room)};
  K0=surfaceView();
  // descent: the bit near the top of the focus, about 900 m across it at first
  K2=fit([1925,2425,-330,-30],focus,w,h,1.1);
  K1a={S:[focus.x+focus.w*.5,focus.y+focus.h*.38],m:900/focus.w};
  K1a.S2=toScreen(K2,H1[0],H1[1],w,h);
  // section: all of it on wide screens and narrow landscape ones; the eastern half, with the hole, the fault and the
  // granite, on narrow portrait ones
  K3=wide?fit([0,W,-720,1010],{x:0,y:hdr,w,h:h-hdr-8},w,h,1):
    w>h?fit([0,W,-720,1010],{x:0,y:hdr,w,h:room},w,h,1):fit([1450,2950,-680,1010],{x:0,y:hdr,w,h:Math.min(h*.64-hdr*.4,room)},w,h,1);
  // the captions' slot holds from where it reaches the top of the screen to the end of the track: caption 01 has
  // settled a little way into the hold, 02 by its middle, and 03 holds to the end
  {const g=geo.getBoundingClientRect(),run=g.height-innerHeight;
   if(run>0&&track){const s=clamp((track.getBoundingClientRect().top-g.top)/run,0,.9);C1=s+.12*(1-s);C2=s+.5*(1-s);}}
  hold0=openingHold();      // the warp's anchors, for tools/qa/geology-check.mjs
  geo.dataset.hold=hold0.toFixed(4);geo.dataset.c1=C1.toFixed(4);geo.dataset.c2=C2.toFixed(4);
  // before the first frame is drawn, caption 01 already waits under the text
  if(shown<0)steps.forEach((el,i)=>el.classList.toggle('on',i===0));
  cur=-1;
}
// the opening holds until the About text has gone, so no ground rises into it while any of it is on screen: in a
// short window the text stays longer, and in the stepped tier the descent arrives whole. The shortest hold (from where
// the score would start the descent to 4% of the track before caption 01) after which the ground behind the text
// never stands higher, against the text, than at the top.
function openingHold(){
  const g=geo.getBoundingClientRect(),t=text.getBoundingClientRect(),run=g.height-innerHeight,base=.15*C1;
  if(run<=0)return base;
  const tb=t.bottom-g.top+20,tr=Math.min(w,t.right-g.left+24),end=Math.min(1,tb/run);
  // screen pixels from the text's foot down to the highest ground under it, at track position p
  const gap=(p,h0)=>{
    const q=warp(p,h0),s=stepped?HOLD[beatAt(q)]:q,v=viewAt(score(s));let top=1e9;
    for(let sx=0;sx<=tr;sx+=16)top=Math.min(top,h/2-(surface(v.x+(sx-w/2)*v.m)-v.y)/v.m);
    return top-(tb-p*run);
  };
  const d0=Math.min(0,gap(0,base)),clear=h0=>{for(let p=.005;p<end;p+=.005)if(gap(p,h0)<d0-1)return false;return true;};
  if(clear(base))return base;
  let lo=base,hi=C1-.04;if(!clear(hi))return hi;
  for(let i=0;i<6;i++){const m=(lo+hi)/2;if(clear(m))hi=m;else lo=m;}
  return hi;
}
// surface: the ridge low in the frame, the ground under the About text (as it stands at the top of the track) below
// it, and the valley (where the hole starts) in view. The widest stretch of ridge that allows it wins, nearest the
// hero's own framing. In a short window that cannot hold all three, the text keeps its clear ground and the valley
// goes below the frame (the descent brings it back).
function surfaceView(){
  const g=geo.getBoundingClientRect(),t=text.getBoundingClientRect(),tb=t.bottom-g.top+28,tr=t.right-g.left+24;
  let best=null;
  const from=Math.min(W,Math.max(1300,w*2.1)),to=Math.min(from,Math.max(1000,w*1.1));
  for(let span=from;span>=to;span*=.92){
    const m=span/w;
    for(let cx=span/2;cx<=W-span/2+1;cx+=50){
      if(cx-span/2>1880||cx+span/2<2100)continue;
      let under=-1e9,top=-1e9,low=1e9;
      for(let sx=0;sx<=w;sx+=8){const s=surface(cx+(sx-w/2)*m);top=Math.max(top,s);low=Math.min(low,s);if(sx<=tr)under=Math.max(under,s);}
      // cy so the ground under the text clears it, and the highest ground sits no higher than 56% down
      const cy=Math.max(under+(tb-h/2)*m,top+(h*.56-h/2)*m);
      const ok=cy<=low+(h/2-36)*m,score=(ok?1e6:0)+span-Math.abs(cx-1500)*.3-(ok?0:(cy-low-(h/2-36)*m)/m*50);
      if(!best||score>best.score)best={score,x:cx,y:cy,m};
    }
  }
  return best;
}
function viewAt(S){
  const b=S.bitP,P=bitAt(b);
  const k1=look(P,[K1a.S[0]+(K1a.S2[0]-K1a.S[0])*b,K1a.S[1]+(K1a.S2[1]-K1a.S[1])*b],Math.exp(Math.log(K1a.m)+(Math.log(K2.m)-Math.log(K1a.m))*b),w,h);
  return mixView(mixView(K0,k1,S.dive),K3,S.back);
}

function render(){
  raf=0;if(!active||!engine)return;
  const t=stepped?HOLD[beatAt(target)]:target;
  // a short follow smooths native touch scrolling; Lenis already smooths the wheel
  cur=cur<0||stepped?t:cur+(t-cur)*.3;
  if(Math.abs(t-cur)<.0005)cur=t;
  const S=score(cur),v=viewAt(S);
  engine.draw(v,S,dpr);
  place(v,S);
  const n=beatAt(cur);
  // caption 01 shows from the start, arriving under the text; each beat after the surface has its caption
  if(n!==shown){shown=n;steps.forEach((el,i)=>el.classList.toggle('on',i===Math.max(0,n-1)));}
  geo.style.setProperty('--scrim',S.scrim.toFixed(3));
  if(cur!==t)raf=requestAnimationFrame(render);else geo.dataset.at=cur.toFixed(3);     // settled, for the QA tools
}
function queue(){if(!active)return;target=progress();if(engine&&!raf)raf=requestAnimationFrame(render);}
function progress(){const r=geo.getBoundingClientRect(),run=r.height-innerHeight;return warp(run>0?clamp(-r.top/run):0,hold0);}

// names beside the rock, the bit and the anchors, in order of importance: a name that would overlap a caption, one
// already set, or the ground's surface, waits; the scale bar follows the zoom
function place(v,S){
  const boxes=[];
  for(const c of cards){const r=c.getBoundingClientRect();if(r.height&&r.bottom>0&&r.top<h)boxes.push([r.left,r.top-4,r.width,r.height+8]);}
  const set=(key,pos,alpha,side)=>{const li=labels[key];if(!li)return;
    let on=pos&&alpha>.01&&pos[0]>-40&&pos[0]<w+40&&pos[1]>focus.y-10&&pos[1]<h;
    if(on){
      const lw=li.offsetWidth||80,x=side==='l'?pos[0]-lw:side==='c'?pos[0]-lw/2:pos[0],y=pos[1]-9,X=v.x+(x+lw/2-w/2)*v.m;
      on=boxes.every(o=>x+lw+6<o[0]||x>o[0]+o[2]+6||y+18+3<o[1]||y>o[1]+o[3]+3)&&toScreen(v,X,surface(X),w,h)[1]<y-4;
      if(on)boxes.push([x,y,lw,18]);
    }
    li.style.opacity=on?alpha.toFixed(3):'0';if(!on)return;
    const dx=side==='l'?'-100%':side==='c'?'-50%':'0px';
    li.style.transform=`translate(${pos[0].toFixed(1)}px,${pos[1].toFixed(1)}px) translate(${dx},-50%)`;};
  // the bit: the rock it is in
  const P=bitAt(S.bitP),bp=toScreen(v,P[0],P[1],w,h),bl=labels.bit;
  if(bl){const name=rockAt(P[0],P[1]);if(bl.textContent!==name)bl.textContent=name;}
  set('bit',[bp[0]+16,bp[1]],S.bitLabel,'r');
  for(const k of Object.keys(ANCHOR)){const a=anchorAt(k),q=toScreen(v,a[0],a[1],w,h);
    set(k,[q[0]+(a[2]==='l'?-10:a[2]==='r'?10:0),q[1]],k==='skarn'||k==='granite'?S.contact:S.named,a[2]);}
  const u=S.named>0?unitLabels(v,wide?{x:w*.4,y:focus.y,w:w*.6,h:h-focus.y}:{x:0,y:focus.y,w,h:Math.min(h*.64,room)},w,h):{};
  ['sandstone','siltstone','shale','limestone'].forEach(k=>set(k,u[k],S.named,'r'));
  if(scaleEl){
    const want=v.m*110,step=[50,100,200,250,500,1000].find(s=>s>=want*.6)||1000;
    scaleBar.style.width=(step/v.m).toFixed(1)+'px';
    const txt=step+' m';if(scaleText.textContent!==txt)scaleText.textContent=txt;
  }
}

/* ---------- life cycle: built near the screen, released far from it ---------- */
// The licences map builds its own context when it comes within 1.5 screens (js/terrain.js), so this one is given up
// at that distance and the page never holds two, unless this section is still on screen (4 screens or more separate
// them at every size measured, so only an extreme zoom-out could need both). Distances are measured when asked, as
// the observers below only say when to ask: their callbacks can arrive in any order.
const lxMap=d.querySelector('#lx .lx-map'),io='IntersectionObserver' in window;
const gap=el=>{const r=el.getBoundingClientRect();return (r.bottom<0?-r.bottom:r.top>innerHeight?r.top-innerHeight:0)/innerHeight;};
const yields=()=>!!lxMap&&gap(lxMap)<1.5&&gap(geo)>0;
function check(){if(engine&&yields())release();else ensure();}
function ensure(){
  if(engine||failed||!active||(io&&(gap(geo)>1.55||yields())))return;    // a little slack: the observer may call at 1.5
  try{engine=build(canvas,()=>{engine=null;fail();});}catch(e){fail();return;}
  geo.dataset.gl='on';     // for tools/qa/geology-check.mjs
  if(!loading)loading=loadImages(()=>{cur=-1;queue();}).catch(fail);
  cur=-1;queue();
}
// a released context cannot be had again from the same canvas, so a fresh one takes its place
function release(){if(!engine)return;engine.dispose();engine=null;const c=canvas.cloneNode(false);canvas.replaceWith(c);canvas=c;geo.dataset.gl='off';}
function fail(){if(failed)return;failed=true;release();if(geo.dataset.gl)geo.dataset.gl='off';layout();}
if(io){
  new IntersectionObserver(check,{rootMargin:'150% 0px'}).observe(geo);
  new IntersectionObserver(()=>{if(gap(geo)>2.95)release();},{rootMargin:'300% 0px'}).observe(geo);
  new IntersectionObserver(check).observe(geo);
  if(lxMap)new IntersectionObserver(check,{rootMargin:'150% 0px'}).observe(lxMap);
}

addEventListener('scroll',queue,{passive:true});
addEventListener('resize',()=>{layout();check();queue();});
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(()=>{layout();queue();});
layout();
if(stepped)geo.classList.add('geo-stepped');
target=progress();
check();
})();
