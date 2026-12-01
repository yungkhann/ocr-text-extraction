/* AREMCA - the traction funnel: one dot for every target.
 * A field of 174 dots, one for each target surveyed, drawn on a 2D canvas while the section's stage stays in view:
 *   targets surveyed    the dots light up in a wave across the field: 174;
 *   sites explored      155 fall back, 19 grow and take a ring;
 *   priority sites      15 of those fall back too, and four lift out of the field into a row, turn copper (the
 *                       licences map's pin) and are named. The next section shows the four on the map.
 * Which dots are chosen comes from a fixed seed and means nothing on its own: the picture counts, it does not locate or
 * rank. The canvas is hidden from assistive technology; the list beside it carries the figures and the names.
 * Tiers:
 *   - no JS, no canvas, or a window too short for the stage (text zoom, landscape phones): the full list, every figure
 *     and caption shown;
 *   - reduced motion, Save-Data or a low-power device (under 4 GB memory or 4 cores): the three settled states, switched
 *     as the stage scrolls;
 *   - otherwise: the scroll-linked drawing.
 * Before the wave reaches them the dots show faintly, so the frame is never empty.
 * It redraws only while the scroll position changes, at most once a frame; nothing loops. */
(function(){
'use strict';
const d=document,nav=navigator,fz=d.getElementById('fz');
if(!fz)return;
const canvas=fz.querySelector('.fz-canvas'),ctx=canvas&&canvas.getContext&&canvas.getContext('2d');
if(!ctx)return;
const stage=fz.querySelector('.fz-stage'),frameEl=fz.querySelector('.fz-frame'),list=fz.querySelector('.fz-steps'),ui=fz.querySelector('.fz-ui');
const steps=[...fz.querySelectorAll('.fz-step')],siteEls=[...fz.querySelectorAll('.fz-sites li')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lite=!!((nav.connection&&nav.connection.saveData)||(nav.deviceMemory&&nav.deviceMemory<4)||(nav.hardwareConcurrency&&nav.hardwareConcurrency<4));
const stepped=reduce||lite;
if(stepped)fz.classList.add('fz-stepped');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const ramp=(p,a,b)=>ease(clamp((p-a)/(b-a)));
const lerp=(a,b,t)=>a+(b-a)*t;

/* ---------- the dots: 174 targets, 19 of them explored, 4 of those the priority sites ---------- */
const TOTAL=174,EXPLORED=19,PRIORITY=4;
let seed=20261031;
const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const dots=[...Array(TOTAL)].map((_,i)=>({i,kind:0,j:rnd()}));
(()=>{
  // the explored sites, spread through the field: in a shuffled order, each kept if it is five places from the others
  const kept=[];
  for(const m of [...dots].sort((a,b)=>a.j-b.j))if(kept.length<EXPLORED&&kept.every(k=>Math.abs(k-m.i)>=5))kept.push(m.i);
  kept.sort((a,b)=>a-b).forEach(i=>{dots[i].kind=1;});
  // the priority sites, spread through the explored ones
  [2,7,12,16].forEach(k=>{dots[kept[k]].kind=2;});
})();
const KEY='Each dot is one target';

/* ---------- the score: what each scroll position shows ---------- */
const HOLD=[.3,.62,.95];           // a settled moment inside each stage (the stepped tier shows only these)
const SWITCH=[.36,.68];            // where the list moves on to the next stage
const stageAt=p=>p<SWITCH[0]?0:p<SWITCH[1]?1:2;
function score(p){
  // each stage's change plays out inside it, and the four named sites hold to the end of the track
  return{reveal:ramp(p,.03,.27),select:ramp(p,.38,.56),lift:ramp(p,.7,.84),pulse:clamp((p-.82)/.14),names:ramp(p,.83,.9)};
}

/* ---------- layout ---------- */
let W=0,H=0,dpr=1,fr=null,R=3,tight=false,active=false,shown=-1;
// the frame's smallest height with each stage open in turn, and whether the stage holds them all
function measure(){
  let fh=Infinity,fits=true;
  steps.forEach((_,i)=>{
    steps.forEach((e,j)=>e.classList.toggle('on',i===j));
    fh=Math.min(fh,frameEl.getBoundingClientRect().height);
    if(ui.scrollHeight>ui.clientHeight+1)fits=false;
  });
  return{fh,fits};
}
function layout(){
  // stacked layouts give the frame what the list leaves; the list grows and shrinks as stages open, so the frame is
  // measured with each stage open and held at the smallest size: the drawing never moves when the stage changes.
  // The stage must hold the heading, a usable frame and the list with any stage open; when it cannot (text zoomed, a
  // short landscape window) the section keeps its static layout: the full list.
  frameEl.style.flex='';fz.classList.add('fz-on','fz-measure');
  const stacked=getComputedStyle(ui).display==='flex';
  let {fh,fits}=measure();
  const r=stage.getBoundingClientRect(),f=frameEl.getBoundingClientRect();
  // the field keeps inside the page's gutters where the frame runs to the screen's edges (stacked layouts)
  const gut=parseFloat(getComputedStyle(ui).paddingLeft)||16,inL=f.left<=r.left+1?gut:0,inR=f.right>=r.right-1?gut:0;
  steps.forEach((e,j)=>e.classList.toggle('on',j===Math.max(0,shown)));
  if(fh<Math.min(170,innerHeight*.22))fits=false;
  if(stacked&&fits)frameEl.style.flex=`0 0 ${Math.floor(fh)}px`;
  fz.classList.remove('fz-measure');
  active=fits;fz.classList.toggle('fz-on',active);
  if(!active){siteEls.forEach(el=>{el.style.opacity='';el.style.transform='';});return;}
  const f2=frameEl.getBoundingClientRect();
  dpr=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;
  // the stage is 100svh, so a phone's toolbar showing or hiding does not reallocate the canvas
  if(canvas.width!==Math.round(W*dpr)||canvas.height!==Math.round(H*dpr)){canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);}
  const pad=Math.min(20,f2.height*.05),key=26;
  fr={x:f2.left-r.left+inL,y:f2.top-r.top+pad,w:f2.width-inL-inR,h:f2.height-2*pad};
  // the field: as many columns as keep the dots evenly spaced in the frame under the key; the last row runs short
  const gw=fr.w,gh=fr.h-key;
  const cols=clamp(Math.round(Math.sqrt(TOTAL*gw/gh)),8,29),rows=Math.ceil(TOTAL/cols);
  const sp=Math.min(gw/cols,gh/rows),ox=fr.x+(gw-sp*(cols-1))/2,oy=fr.y+key+(gh-sp*(rows-1))/2;
  R=clamp(sp*.13,1.8,4);
  for(const m of dots){
    const c=m.i%cols,rw=Math.floor(m.i/cols);m.gx=ox+c*sp;m.gy=oy+rw*sp;
    // the wave runs from the top left to the bottom right, a little uneven
    m.o=.82*(c/(cols-1)*.55+rw/Math.max(1,rows-1)*.45)+.12*m.j;
  }
  // the four land on grid points along the middle row, evenly apart, named in the list's order from left to right;
  // the field clears around each (m.clear: the distance to the nearest landing point, in grid steps)
  const slot=fr.w/PRIORITY,mid=oy+sp*Math.floor((rows-1)/2);
  dots.filter(m=>m.kind===2).sort((a,b)=>a.gx-b.gx||a.gy-b.gy).forEach((m,k)=>{
    const c=clamp(Math.round((fr.x+slot*(k+.5)-ox)/sp),0,cols-1);m.fx=ox+c*sp;m.fy=mid;m.site=siteEls[k];});
  const lands=dots.filter(m=>m.kind===2);
  for(const m of dots)m.clear=m.kind===2?9:Math.min(...lands.map(l=>Math.hypot(m.gx-l.fx,m.gy-l.fy)))/sp;
  for(const s of siteEls)s._w=s.offsetWidth;
  // names too wide to sit side by side take turns above and below their pins
  tight=siteEls.some(s=>s._w>slot-12);
  cur=-1;
}

/* ---------- drawing ---------- */
let target=0,cur=-1,raf=0;
const INK=[232,237,242],CU=[229,161,109],RING='200,121,69',GROUND='6,20,38';
const rgba=(c,a)=>`rgba(${c.map(Math.round).join(',')},${clamp(a).toFixed(3)})`;
const dot=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,7);};
function draw(){
  raf=0;if(!active)return;
  const t=stepped?HOLD[stageAt(target)]:target;
  // a short follow smooths native touch scrolling; Lenis already smooths the wheel
  cur=cur<0||stepped?t:cur+(t-cur)*.32;
  if(Math.abs(t-cur)<.0004)cur=t;
  const S=score(cur);
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  // the key
  ctx.font='12px "Martian Mono", ui-monospace, monospace';ctx.textBaseline='top';
  ctx.fillStyle=rgba([169,182,207],1);ctx.fillText(KEY,fr.x,fr.y);
  // the field, then the four on top as they lift out of it
  for(const pass of [0,1])for(const m of dots){
    if((m.kind===2)!==!!pass)continue;
    const a=.14+.86*clamp((S.reveal*1.12-m.o)/.12);
    let x=m.gx,y=m.gy,r=R,al=.9*a,c=INK;
    if(m.kind===0){al*=1-.7*S.select-.12*S.lift;r=R*(1-.25*S.select);}
    else if(m.kind===1){al*=1-.5*S.lift;r=R*(1+.45*S.select);}
    if(m.kind!==2)al*=1-S.lift*(1-clamp((m.clear-.7)/1.1));
    else{const e=S.lift;x=lerp(m.gx,m.fx,e);y=lerp(m.gy,m.fy,e);r=lerp(R*(1+.45*S.select),5,e);c=INK.map((v,k)=>lerp(v,CU[k],e));al=lerp(al,1,e);}
    // explored sites take a ring, and give it up when the four lift out; the four trade theirs for the pin's copper ring
    const ring=m.kind?S.select*(1-S.lift):0;
    if(ring>.01){ctx.strokeStyle=rgba(INK,.7*ring*a);ctx.lineWidth=1.25;dot(x,y,R*2.7);ctx.stroke();}
    if(m.kind===2&&S.lift>0){ctx.fillStyle=`rgba(${GROUND},${(.85*S.lift).toFixed(3)})`;dot(x,y,r+2);ctx.fill();}
    ctx.fillStyle=rgba(c,al);dot(x,y,r);ctx.fill();
    if(m.kind===2&&S.lift>0){
      ctx.strokeStyle=`rgba(${RING},${(.8*S.lift).toFixed(3)})`;ctx.lineWidth=1.25;dot(x,y,11);ctx.stroke();
      if(S.pulse>0&&S.pulse<1){ctx.strokeStyle=rgba(CU,.7*(1-S.pulse));dot(x,y,11+24*S.pulse);ctx.stroke();}
    }
  }
  names(S);
  const n=stageAt(cur);
  if(n!==shown){shown=n;steps.forEach((el,i)=>{el.classList.toggle('on',i===n);el.classList.toggle('done',i<n);});}
  list.style.setProperty('--p',(stepped?(n+1)/3:clamp(cur/.95)).toFixed(4));
  if(cur!==t)raf=requestAnimationFrame(draw);
}
// each name centred under its pin (or, in a tight row, every other one above it), kept inside the frame
function names(S){
  const LH=20;
  for(const m of dots){
    if(m.kind!==2||!m.site)continue;
    const st=m.site.style;st.opacity=S.names.toFixed(3);if(S.names<=0)continue;
    const w=m.site._w||80,up=tight&&siteEls.indexOf(m.site)%2===1;
    const bx=clamp(m.fx-w/2,fr.x,fr.x+fr.w-w),by=up?m.fy-18-LH:m.fy+18;
    st.transform=`translate(${bx.toFixed(1)}px,${by.toFixed(1)}px)`;
  }
}

/* ---------- scroll ---------- */
function progress(){const r=fz.getBoundingClientRect(),run=r.height-innerHeight;return run>0?clamp(-r.top/run):0;}
function queue(){if(!active)return;target=progress();if(!raf)raf=requestAnimationFrame(draw);}
addEventListener('scroll',queue,{passive:true});
addEventListener('resize',()=>{layout();queue();});
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(()=>{layout();queue();});
layout();
// the list is right before anything is drawn
steps.forEach((el,i)=>{el.classList.toggle('on',i===0);});shown=0;
queue();
})();
