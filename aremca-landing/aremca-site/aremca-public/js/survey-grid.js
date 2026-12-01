/* AREMCA - About: the survey grid behind the statement (2026-11-05).
 * Station dots on a lattice (72px, 48px on phones) joined by faint hairlines; two slow anomalies drift over them on
 * Lissajous paths (23s and 31s) and warm the stations under them towards copper; every 2.5 to 4 seconds a flight line
 * runs along a row, like an airborne survey (at most two at once). A 2D canvas at device pixel ratio 1, at most 30
 * frames a second, drawn only while About is on screen and the tab is visible; under reduced motion it is one still
 * frame. Decorative only (aria-hidden); the statement over it keeps its contrast (the stations are 2px, the warm
 * ones at most 60% copper). */
(function(){
'use strict';
const d=document,cv=d.querySelector('.about .sgrid'),sec=cv&&cv.parentElement;
if(!cv||!cv.getContext)return;
const g=cv.getContext('2d');if(!g)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const base=d.createElement('canvas'),bg=base.getContext('2d');
let W=0,H=0,step=72,cols=0,rows=0,ox=0,oy=0,pts=[],streaks=[],nextStreak=0,lanes=[];

function build(){
  W=Math.round(sec.clientWidth);H=Math.round(sec.clientHeight);
  if(!W||!H)return;
  step=W<600?48:72;
  cv.width=base.width=W;cv.height=base.height=H;
  cols=Math.floor(W/step)+1;rows=Math.floor(H/step)+1;
  ox=Math.round((W-(cols-1)*step)/2);oy=Math.round(step*.6);
  pts=[];
  bg.clearRect(0,0,W,H);
  bg.strokeStyle='rgba(0,32,96,.045)';bg.lineWidth=1;bg.beginPath();
  for(let c=0;c<cols;c++){const x=ox+c*step+.5;bg.moveTo(x,0);bg.lineTo(x,H);}
  for(let r=0;r<rows;r++){const y=oy+r*step+.5;bg.moveTo(0,y);bg.lineTo(W,y);}
  bg.stroke();
  // flight lines keep to the rows clear of the statement
  const tb=sec.querySelector('.about-in'),sr=sec.getBoundingClientRect(),r0=tb?tb.getBoundingClientRect():null;
  lanes=[];for(let r=0;r<rows;r++){const y=oy+r*step;if(!r0||y<r0.top-sr.top-24||y>r0.bottom-sr.top+24)lanes.push(y);}
  bg.fillStyle='rgba(0,32,96,.2)';
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=ox+c*step,y=oy+r*step;pts.push(x,y);bg.fillRect(x-1,y-1,2,2);}
}

// the anomalies: soft Gaussian blobs on Lissajous paths, as fractions of the section
function blobs(t){
  const a=2*Math.PI*t/23,b=2*Math.PI*t/31;
  return[[.5+.3*Math.sin(a),.42+.22*Math.sin(b+1.1)],[.5+.34*Math.sin(b+2.4),.5+.2*Math.sin(a*1.3)]];
}
function draw(t){
  g.clearRect(0,0,W,H);g.drawImage(base,0,0);
  const bl=blobs(t).map(([x,y])=>[x*W,y*H]),s2=2*Math.pow(Math.min(W,H*1.6)*.17,2);
  g.fillStyle='#c87945';
  for(let i=0;i<pts.length;i+=2){
    const x=pts[i],y=pts[i+1];
    let v=0;for(const[bx,by]of bl){const e=Math.exp(-((x-bx)*(x-bx)+(y-by)*(y-by))/s2);if(e>v)v=e;}
    if(v<.06)continue;
    g.globalAlpha=Math.min(.6,v*.62);
    const r=1+v*.9;g.fillRect(x-r,y-r,2*r,2*r);
  }
  g.globalAlpha=1;
  // flight lines: a short bright head with a fading tail, along one row
  for(const s of streaks){
    const x=s.x0+(t-s.t0)*s.v,tail=s.v*.45;
    const gr=g.createLinearGradient(x-tail*Math.sign(s.v),0,x,0);
    gr.addColorStop(0,'rgba(200,121,69,0)');gr.addColorStop(1,'rgba(200,121,69,.55)');
    g.strokeStyle=gr;g.lineWidth=1;g.beginPath();g.moveTo(x-tail*Math.sign(s.v),s.y+.5);g.lineTo(x,s.y+.5);g.stroke();
  }
}
function spawn(t){
  if(t<nextStreak)return;
  nextStreak=t+2.5+Math.random()*1.5;
  if(streaks.length>=(W<600?1:2)||!lanes.length)return;
  const dir=Math.random()<.5?1:-1;
  streaks.push({y:lanes[Math.floor(Math.random()*lanes.length)],x0:dir>0?-40:W+40,v:dir*(W<600?320:520),t0:t});
}

let raf=0,on=false,lastT=-1;
function frame(ms){
  raf=0;if(!on||d.hidden)return;
  const t=ms/1000;
  if(t-lastT>=1/30-.002){
    lastT=t;spawn(t);
    streaks=streaks.filter(s=>{const x=s.x0+(t-s.t0)*s.v;return s.v>0?x-s.v*.45<W:x+(-s.v)*.45>0;});
    draw(t);
  }
  raf=requestAnimationFrame(frame);
}
const start=()=>{if(!raf&&on&&!d.hidden)raf=requestAnimationFrame(frame);};

build();
if(reduce){draw(0);}
else{
  new IntersectionObserver(es=>{on=es.some(e=>e.isIntersecting);start();}).observe(sec);
  d.addEventListener('visibilitychange',start);
}
let rt=0;
new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(()=>{const w=Math.round(sec.clientWidth),h=Math.round(sec.clientHeight);if(w===W&&h===H)return;build();if(reduce)draw(0);},120);}).observe(sec);
})();
