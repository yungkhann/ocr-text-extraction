/* AREMCA - Platform: the method as a guided sequence (2026-11-05).
 * Without JS, and under reduced motion, the three steps stand as they are written: each with its picture above it
 * (css/style.css). With motion, the pictures move into one sticky panel (.pf-live): the step at the reading line is
 * the active one; its picture wipes up into the panel behind the copper read-line, a copper survey tick slides along
 * the panel's edge to it, the
 * panel's frame counter rolls (01 / 03) and the step's text inks itself word by word. Wide screens only (1024px and
 * up): text left, panel right, the reading line at the middle of the window. Narrower, the steps stay stacked with
 * their pictures, as without motion (the pictures go back if the window narrows). Work happens only while the
 * Platform is on screen, at most once a frame. */
(function(){
'use strict';
const d=document,pf=d.getElementById('pf');
if(!pf||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const steps=[...pf.querySelectorAll('.pf-step')],panel=pf.querySelector('.pf-panel'),tick=pf.querySelector('.pf-tick');
if(!steps.length||!panel)return;
const wide=matchMedia('(min-width: 1024px)');
const n=steps.length,pad=i=>String(i+1).padStart(2,'0');

const figs=steps.map(s=>s.querySelector('.pf-fig'));
// the frame counter (aria-hidden: the step's own index says the same)
const odo=d.createElement('p');odo.className='odo';odo.setAttribute('aria-hidden','true');
odo.innerHTML=`<span class="odo-win"><span class="odo-col">${steps.map((s,i)=>`<i>${pad(i)}</i>`).join('')}</span></span><b>/ ${pad(n-1)}</b>`;
const col=odo.querySelector('.odo-col');
// the read-line rides the edge of each wipe (same duration and curve as the clip-path transition in css/style.css)
const read=d.createElement('span');read.className='pf-read';read.setAttribute('aria-hidden','true');

// each step's text, split into words for the write head (shown inked when the steps are stacked)
const bodies=steps.map(s=>{
  const p=s.querySelector('.pf-text>p:last-child');
  const walk=node=>{for(const c of [...node.childNodes]){
    if(c.nodeType===3){const f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{
      if(!t)return;if(/^\s+$/.test(t)){f.append(t);return;}const w=d.createElement('span');w.className='w';w.textContent=t;f.append(w);});c.replaceWith(f);}
    else if(c.nodeType===1&&c.tagName!=='ABBR')walk(c);
    else if(c.tagName==='ABBR')c.classList.add('w');
  }};
  walk(p);p.classList.add('wh');return[...p.querySelectorAll('.w')];
});

let active=-1,zc=1,live=false;
// wide: the pictures move into the panel, in order; narrow: back to their steps, every word inked
function setLive(on){
  if(on===live)return;live=on;
  if(on){figs.forEach(f=>panel.append(f));panel.append(odo,read);pf.classList.add('pf-live');active=-1;activate(0);queue();}
  else{
    pf.classList.remove('pf-live');odo.remove();read.remove();
    figs.forEach((f,i)=>{f.classList.remove('on');f.style.transition='';f.style.zIndex='';steps[i].prepend(f);});
    steps.forEach(s=>s.classList.remove('on'));bodies.forEach(b=>b.forEach(w=>w.classList.add('on')));active=-1;
  }
}
function activate(i){
  if(i===active)return;
  const first=active<0;active=i;
  steps.forEach((s,j)=>s.classList.toggle('on',j===i));
  const f=figs[i];
  // the incoming picture starts clipped and wipes up over the one before it
  f.style.transition='none';f.classList.remove('on');void f.offsetWidth;f.style.transition='';
  f.style.zIndex=String(++zc);
  if(first)f.style.transition='none';
  f.classList.add('on');
  if(first){void f.offsetWidth;f.style.transition='';}
  else if(read.animate){const h=panel.clientHeight;read.animate([{transform:'translate3d(0,0,0)',opacity:1},{transform:`translate3d(0,${-h*.86}px,0)`,opacity:1,offset:.86},{transform:`translate3d(0,${-h}px,0)`,opacity:0}],{duration:1100,easing:'cubic-bezier(.16,1,.3,1)'});}
  tick.style.setProperty('--step',(2*i/Math.max(1,n-1)).toFixed(3)); // 25%, 50%, 75% of the panel's edge
  col.style.transform=`translate3d(0,${-i}em,0)`;
  bodies[i].forEach((w,j)=>{w.style.setProperty('--d',j*22+'ms');w.classList.add('on');});
}

let queued=false;
function check(){
  queued=false;if(!live)return;
  const lineY=innerHeight*.5;
  let i=0;
  steps.forEach((s,j)=>{if(s.getBoundingClientRect().top<lineY)i=j;});
  activate(i);
}
const queue=()=>{if(!queued){queued=true;requestAnimationFrame(check);}};
let on=false;
new IntersectionObserver(es=>{
  const vis=es.some(e=>e.isIntersecting);if(vis===on)return;on=vis;
  if(on){addEventListener('scroll',queue,{passive:true});queue();}else removeEventListener('scroll',queue);
}).observe(pf);
wide.addEventListener('change',()=>setLive(wide.matches));
setLive(wide.matches);
if(!live)bodies.forEach(b=>b.forEach(w=>w.classList.add('on')));
})();
