/* AREMCA - "The Descent" (#hero, 2026-11-06, "Read the Ground"). The hero and the archive sequence are one pinned
 * stage (460vh of scroll on wide screens, 360vh on phones), every picture full bleed:
 *   rest     the valley: sky, headline, land; the descriptor and the two actions at its darkened foot;
 *   exit     on the first scroll the headline, the descriptor and the actions leave together while the camera moves
 *            down a little (the land grows from its foot); nothing else changes until they have gone;
 *   lift     the copper survey line lifts the land away (owner approval T-1, D24): the valley rises off the stage on
 *            the line, fading as it goes, and the record of the same ground, the Soviet sheet, settles from 1.05
 *            beneath it (the lift starts as the headline's exit ends, so no frame is empty);
 *   1 to 4   a statement over the sheet's foot; then one dissolve: the Sentinel-2 image of the same ground comes up
 *            under the sheet, which stays over it, multiplied, its red anomaly registered on the ground (the date and
 *            resolution as a note); the copper outline draws along the anomaly with the second statement and the
 *            sheet fades away; the camera moves in on the outline (centred on it, sized to fit, at most 1.35) and the
 *            label arrives on a leader; the last caption is the link to the licences.
 * Each caption rises 28px into place as it fades in and rises on as it fades out, like every title on the page; each
 * statement holds about 13% of the pin, the link about 19%. Where the outline passes under the statements it is
 * dimmed (a mask on the outline, set from the caption slot's top), so the copper never runs through the type.
 * After the pin the stage sinks at 40% of the scroll speed while About covers it.
 * Tiers: no JS: the valley, then the two images side by side with the captions in flow (css/style.css). Reduced
 * motion: nothing scrubs; the valley, then four stills that cross-fade as their captions switch. Otherwise the
 * scroll-linked sequence. Work happens only while the stage is on screen (IntersectionObserver), at most once a frame
 * and only when the scroll position or the size changes; nothing loops. Only transform and opacity change (and the
 * outline's stroke-dashoffset and mask). */
(function(){
'use strict';
const d=document,fa=d.getElementById('fa');
if(!fa||!('IntersectionObserver' in window))return;
const $=s=>fa.querySelector(s),$$=s=>[...fa.querySelectorAll(s)];
const track=$('.fa-track'),stage=$('.fa-stage'),land=$('.hero'),sky=$('.hero-sky'),ground=$('.hero-land'),dim=$('.hero-dim');
const h1=$('.hero-h'),chip=$('.ds-chip'),cities=$('.hero-cities'),cue=$('.ds-cue'),lift=$('.ds-line');
const frame=$('.fa-frame'),mapA=$('.fa-map'),fx=$('.fa-fx'),target=$('.fa-target'),tag=$('.fa-tag');
const grat=$('.fa-grat'),marks=$('.fa-ticks'),caps=$$('.fa-cap'),ticks=$$('.fa-t'),zone=$('.fa-zone'),capsEl=$('.fa-caps');
const sec=fa.closest('section'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const phoneMQ=matchMedia('(max-width: 599px)');

const MW=2400,MH=1600,TALL=900,TX0=750;              // the master grid, and the phones' crop (columns 750 to 1650)
const CX=+zone.dataset.cx,CY=+zone.dataset.cy,BOX=zone.dataset.box.split(' ').map(Number);
const EX=(()=>{const n=zone.querySelector('path').getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number),e={r:[-1e9,0],l:[1e9,0]};
  for(let i=0;i+1<n.length;i+=2){if(n[i]>e.r[0])e.r=[n[i],n[i+1]];if(n[i]<e.l[0])e.l=[n[i],n[i+1]];}return e;})();
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const ramp=(p,a,b)=>ease(clamp((p-a)/(b-a)));
const pulse=(p,a,b,e)=>clamp(Math.min((p-a)/e,(b-p)/e));

/* ---------- the score: what each scroll position shows ---------- */
const SLOT=[[.15,.38],[.39,.52],[.52,.75],[.76,1]];  // each caption's share of the scroll (in 22% of it, out in the last 20%)
function score(p){
  return{exit:ramp(p,.01,.075),sink:ramp(p,0,.18),
    lift:ramp(p,.055,.16),liftLine:pulse(p,.05,.165,.012),settle:ramp(p,.055,.3),marks:ramp(p,.14,.24),
    // one dissolve: the satellite comes up under the sheet, which stays over it (multiplied) until the outline is drawn
    sat:ramp(p,.36,.47),ghost:ramp(p,.36,.47)*(1-ramp(p,.64,.74)),trace:ramp(p,.36,.47),draw:ramp(p,.5,.64),
    zoom:ramp(p,.72,.88),label:ramp(p,.8,.87)};
}
// reduced motion: the valley until 10%, then one still per beat
const CAPR=[.1,.38,.52,.76],STILL=[.3,.5,.72,1];
const beatAt=p=>p>=CAPR[3]?3:p>=CAPR[2]?2:p>=CAPR[1]?1:p>=CAPR[0]?0:-1;

/* ---------- the captions (motion tier): each rises 28px into place as it fades in, and on as it fades out ---------- */
function paintCaps(p){
  for(let i=0;i<caps.length;i++){
    const c=caps[i],[a,b]=SLOT[i],u=(p-a)/(b-a);
    const tin=ease(clamp(u/.22)),tout=i<caps.length-1?ease(clamp((u-.8)/.2)):0;
    const o=tin*(1-tout),y=(1-tin)*28-tout*20,key=o.toFixed(3)+':'+y.toFixed(1);
    if(key===c._key)continue;c._key=key;
    c.style.opacity=o.toFixed(3);
    c.style.transform=o>0&&Math.abs(y)>.05?`translate3d(0,${y.toFixed(1)}px,0)`:'';
    c.classList.toggle('on',o>.5);
  }
}

/* ---------- layout: frame size, master scale, the camera's end, the coordinates at rest ---------- */
let H=0,fw=0,fh=0,k=1,phone=false,ix0=0,ix1=MW,zEnd=1.2,cEnd=[CX,CY],tw=0,th=0,capTop=0;
function layout(){
  phone=phoneMQ.matches;H=stage.clientHeight||innerHeight;
  fw=frame.clientWidth;fh=frame.clientHeight;
  k=phone?Math.max(fw/TALL,fh/MH):Math.max(fw/MW,fh/MH);
  ix0=phone?TX0:0;ix1=phone?TX0+TALL:MW;
  // the camera's end: centred on the outline (the part inside the picture), sized to fit it, between 1.1 and 1.35
  const bl=Math.max(BOX[0],ix0),br=Math.min(BOX[2],ix1),bh=BOX[3]-BOX[1];
  zEnd=clamp(Math.min(fw*.9/((br-bl)*k),fh*.94/(bh*k)),1.1,1.35);
  cEnd=[(bl+br)/2,(BOX[1]+BOX[3])/2];
  // each coordinate's box at rest (frame px; they sit in the margin outside the frame), and the ground it marks
  const fr=frame.getBoundingClientRect();
  for(const t of ticks){
    t.classList.remove('off');t.style.transform='';t._off=null;
    t._along=t.classList.contains('fa-top')||t.classList.contains('fa-bottom');
    const r=t.getBoundingClientRect();
    t._r=t._along?[r.left-fr.left,r.right-fr.left]:[r.top-fr.top,r.bottom-fr.top];
    t._pos=(t._r[0]+t._r[1])/2;
    t._u=t._along?MW/2+(t._pos-fw/2)/k:MH/2+(t._pos-fh/2)/k;
  }
  tw=target.firstElementChild.offsetWidth;th=target.firstElementChild.offsetHeight;
  // the top of the statements' slot (frame px): the outline is dimmed below it
  capTop=capsEl?capsEl.getBoundingClientRect().top-fr.top:fh;
  last='';
}
// the camera: which master point sits at the frame's centre, and how close; kept inside the picture
function cam(s){
  const z=(1+.05*(1-s.settle))*(1+(zEnd-1)*s.zoom);
  let cx=MW/2+(cEnd[0]-MW/2)*s.zoom,cy=MH/2+(cEnd[1]-MH/2)*s.zoom;
  const hw=fw/(2*k*z),hh=fh/(2*k*z);
  cx=ix1-ix0>2*hw?clamp(cx,ix0+hw,ix1-hw):(ix0+ix1)/2;
  cy=MH>2*hh?clamp(cy,hh,MH-hh):MH/2;
  return{z,cx,cy,sx:u=>fw/2+(u-cx)*k*z,sy:v=>fh/2+(v-cy)*k*z};
}

/* ---------- drawing one moment ---------- */
function paintLand(s,scrolled){
  // the camera goes down a little: the land grows from its foot, the sky barely
  ground.style.scale=(1+.05*s.sink).toFixed(4);sky.style.scale=(1+.015*s.sink).toFixed(4);
  // the headline, the descriptor and the actions leave together, a little upward, before the land is lifted
  const E=s.exit,eo=(1-E).toFixed(3);
  h1.style.opacity=eo;h1.style.transform=E?`translate3d(0,${(-E*24).toFixed(1)}px,0)`:'';
  chip.style.opacity=eo;cities.style.opacity=eo;
  chip.style.transform=E?`translate3d(0,${(-E*14).toFixed(1)}px,0)`:'';
  chip.style.pointerEvents=E>.5?'none':'';
  cue.style.opacity=(1-clamp(scrolled/300)).toFixed(3);
  // the lift: the valley rises off the stage on the copper survey line (its foot), uncovering the sheet
  const L=s.lift,up=L*H*1.04;
  land.style.transform=L?`translate3d(0,${(-up).toFixed(1)}px,0)`:'';
  land.style.opacity=L?(1-.9*clamp((L-.35)/.65)).toFixed(3):'';
  // (never visibility:hidden: the layer holds the page's h1, which must stay in the accessibility tree; lifted, it is
  // off the top of the window anyway; audit A11Y-02)
  dim.style.opacity=(.3*L).toFixed(3);
  lift.style.transform=`translate3d(0,${(H-up).toFixed(1)}px,0)`;
  lift.style.opacity=s.liftLine.toFixed(3);
  // the capsule is light over the sky and the paper, and dark once the satellite has come up
  const hd=s.sat<.5?'light':'dark';if(sec.dataset.hdr!==hd){sec.dataset.hdr=hd;d.dispatchEvent(new Event('hdrtheme'));}
}
const hdrEl=d.getElementById('hdr');
const hdrH=()=>hdrEl?hdrEl.offsetHeight*.6:60;
function paintMap(m,s,c){
  const sat=m.querySelector('.fa-sat'),ghost=m.querySelector('.fa-ghost'),path=m.querySelector('.fa-zone path');
  const tx=k*(MW/2-c.cx*c.z),ty=k*(MH/2-c.cy*c.z);
  m.style.transform=`translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(${c.z.toFixed(4)})`;
  sat.style.opacity=s.sat.toFixed(3);
  path.style.strokeDashoffset=(1-s.draw).toFixed(4);
  // the outline at 28% where it passes under the statements (the mask is in the map's own px)
  const loc=Y=>((Y-fh/2-ty)/c.z+k*MH/2).toFixed(1),svg=path.ownerSVGElement;
  const mk=`linear-gradient(180deg,#000 ${loc(capTop-56)}px,rgba(0,0,0,.28) ${loc(capTop-6)}px)`;
  if(svg._mk!==mk){svg._mk=mk;svg.style.webkitMaskImage=mk;svg.style.maskImage=mk;}
  ghost.style.opacity=(.62*s.ghost).toFixed(3);
}
function paintFrame(s,c,still){
  fx.style.opacity=(1-s.sat).toFixed(3);   // the paper's grain goes with the paper
  const mk=still?'1':s.marks.toFixed(3);
  grat.style.opacity=mk;marks.style.opacity=mk;
  // the placeholder label shows whenever the sheet does, and while the outline traced from it is on the ground
  tag.style.opacity=Math.max(1-s.sat,s.trace).toFixed(3);
  // the coordinates move with the camera, so they stay true at the edges; one too near a corner is not shown
  for(const t of ticks){
    const dv=(t._along?c.sx(t._u):c.sy(t._u))-t._pos,size=t._along?fw:fh;
    const off=t._r[0]+dv<56||t._r[1]+dv>size-56;
    if(off!==t._off){t.classList.toggle('off',off);t._off=off;}
    t.style.transform=Math.abs(dv)<.05?'':t._along?`translate3d(${dv.toFixed(1)}px,0,0)`:`translate3d(0,${dv.toFixed(1)}px,0)`;
  }
  // the label sits on a leader from the outline's outermost point (right, else left), else over its centre
  const G=28,rx=c.sx(EX.r[0]),lx=c.sx(EX.l[0]);
  let x,y,side;
  // (outside the outline where there is room, else inside it from the same point; data-side is where the leader is)
  const inR=EX.r[0]<=ix1&&rx<=fw-14,inL=EX.l[0]>=ix0&&lx>=14;
  if(inR&&rx+G+tw<=fw-14){side='r';x=rx+G;y=c.sy(EX.r[1])-th/2;}
  else if(inL&&lx-G-tw>=14){side='l';x=lx-G-tw;y=c.sy(EX.l[1])-th/2;}
  else if(inR&&rx-G-tw>=14){side='l';x=rx-G-tw;y=c.sy(EX.r[1])-th/2;}
  else if(inL&&lx+G+tw<=fw-14){side='r';x=lx+G;y=c.sy(EX.l[1])-th/2;}
  else{side='c';x=clamp(c.sx(CX)-tw/2,12,fw-tw-12);y=c.sy(CY)-th/2;}
  y=clamp(y,hdrH()/.6+44,fh-th-12);   // clear of the capsule and the placeholder tag
  if(target.dataset.side!==side)target.dataset.side=side;
  target.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
  if(!still)target.style.opacity=s.label.toFixed(3);
}

/* ---------- the reduced tier: the valley, then two plates, the next still fading in over the last ---------- */
const maps=[mapA];
let front=0,still=-2,anim=null,shownCap=-2;
if(reduce){
  const b=mapA.cloneNode(true);b.setAttribute('aria-hidden','true');
  b.querySelectorAll('img').forEach(i=>{i.alt='';});
  b.style.opacity='0';mapA.after(b);maps.push(b);
}
function caption(i,fade){
  if(i===shownCap)return;shownCap=i;
  caps.forEach((c,j)=>c.classList.toggle('on',j===i));
  if(fade&&i>=0&&caps[i].animate)caps[i].animate([{opacity:0},{opacity:1}],{duration:200,easing:'ease-out'});
}
function showLand(on,fade){
  const o=on?'1':'0';if(land.style.opacity===o)return;
  // (opacity, not visibility: the layer holds the page's h1, audit A11Y-02)
  land.style.opacity=o;land.style.pointerEvents=on?'':'none';
  if(fade&&land.animate)land.animate([{opacity:on?0:1},{opacity:on?1:0}],{duration:200,easing:'ease-out'});
}
function showStill(i){
  if(i===still)return;
  const first=still===-2;still=i;
  showLand(i<0,!first);sec.dataset.hdr=i<1?'light':'dark';d.dispatchEvent(new Event('hdrtheme'));
  const b=Math.max(0,i),s=score(STILL[b]),c=cam(s);
  if(anim){anim.cancel();anim=null;}
  const inc=maps[1-front],out=maps[front];
  paintMap(inc,s,c);paintFrame(s,c,true);caption(i,!first);
  const label=b===3?'1':'0';
  if(target.style.opacity!==label){target.style.opacity=label;if(!first&&label==='1'&&target.animate)target.animate([{opacity:0},{opacity:1}],{duration:200,easing:'ease-out'});}
  inc.style.zIndex='2';out.style.zIndex='1';inc.style.opacity='1';out.style.opacity='1';
  front=1-front;
  if(first||!inc.animate){out.style.opacity='0';return;}
  anim=inc.animate([{opacity:0},{opacity:1}],{duration:200,easing:'ease-out'});
  anim.onfinish=()=>{out.style.opacity='0';anim=null;};
}

/* ---------- scroll ---------- */
let queued=false,last='';
const geo=()=>{const r=track.getBoundingClientRect(),run=r.height-innerHeight;
  return{p:run>0?clamp(-r.top/run):0,scrolled:Math.max(0,-r.top),after:Math.max(0,innerHeight-r.bottom),top:scrollY+r.top,run};};
function paint(g){
  const s=score(g.p),c=cam(s);
  paintLand(s,g.scrolled);paintMap(mapA,s,c);paintFrame(s,c,false);paintCaps(g.p);
  // after the pin, the stage sinks at 40% of the scroll speed under the credit and About
  stage.style.transform=g.after>0?`translate3d(0,${(Math.min(g.after,innerHeight)*.4).toFixed(1)}px,0)`:'';
  // the placeholder label holds its place in the window while the stage drifts up, so it never slides under the
  // capsule and stays readable for as long as the outline traced from the sheet does (audit CRED-01)
  const hold=g.after-Math.min(g.after,innerHeight)*.4;
  tag.style.transform=hold>0?`translate3d(0,${hold.toFixed(1)}px,0)`:'';
}
function frameTick(){
  queued=false;
  const g=geo();
  if(reduce){showStill(beatAt(g.p));return;}
  const key=g.p.toFixed(5)+':'+Math.round(Math.min(g.after,innerHeight));
  if(key===last)return;last=key;
  paint(g);
}
const queue=()=>{if(!queued){queued=true;requestAnimationFrame(frameTick);}};
const onResize=()=>{layout();if(reduce){const i=still;still=-2;showStill(i===-2?beatAt(geo().p):i);}else queue();};

// the satellite is decoded before the wipe can reach it: once the stage is near, it loads and decodes
let primed=false;
function prime(){
  if(primed)return;primed=true;
  fa.querySelectorAll('.fa-arc img,.fa-sat img,.fa-ghost img').forEach(img=>{img.loading='eager';if(img.decode)img.decode().catch(()=>{});});
}

let on=false;
new IntersectionObserver(es=>{
  const vis=es.some(e=>e.isIntersecting);
  if(vis){prime();}
  if(vis===on)return;on=vis;
  if(on){addEventListener('scroll',queue,{passive:true});addEventListener('resize',onResize);layout();if(reduce){still=-2;showStill(beatAt(geo().p));}else queue();}
  else{removeEventListener('scroll',queue);removeEventListener('resize',onResize);}
},{rootMargin:'40% 0px 40% 0px'}).observe(track);
phoneMQ.addEventListener('change',()=>{if(on)onResize();});
d.fonts&&d.fonts.ready.then(()=>{if(on)onResize();});

// keyboard: the actions live at rest and the link in the last beat; focusing one brings its moment on screen
const jump=y=>{const L=window.aremcaLenis;if(L)L.scrollTo(y,{immediate:true,force:true});else scrollTo(0,y);};
chip.addEventListener('focusin',()=>{const g=geo();if(g.p>.004)jump(g.top);});
const link=$('.fa-link');
link.addEventListener('focus',()=>{const g=geo();if(reduce?beatAt(g.p)!==3:g.p<.9)jump(g.top+g.run*.95);});

if(reduce){fa.classList.add('fa-still');}
else fa.classList.add('fa-live');
layout();
if(reduce)showStill(beatAt(geo().p));else paint(geo());
})();
