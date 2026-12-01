/* AREMCA - page choreography (2026-11-05, "The Descent").
 * Works in three tiers:
 *   - no JS: every section is visible in its static flow layout (see css/style.css);
 *   - reduced motion or no GSAP: menu, copy email, the header and the active link work; nothing moves; text is shown
 *     fully inked and the horizon edges are static profiles;
 *   - full motion: Lenis smooth scroll, the About horizon edge rising from flat, every
 *     title rising line by line from behind masks, the write head (the About statement by word, on the scroll), the
 *     read-line drawing the service rules, cascades for the site cards, the board and the close, and the funnel's
 *     tilting cards and rising digits.
 * The scenes with their own scripts follow the scroll position themselves and need neither GSAP nor Lenis: the Descent
 * (js/archives.js), the About survey grid (js/survey-grid.js), the Platform sequence (js/steps.js), the licences map
 * (js/licences.js on js/terrain.js) and the traction funnel (js/funnel.js). */
(function(){
'use strict';
const d=document,root=d.documentElement;
const $=(s,c=d)=>c.querySelector(s),$$=(s,c=d)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const motion=!reduce&&!!(window.gsap&&window.ScrollTrigger);
if(motion)root.classList.add('motion');

/* ---------- header: its theme follows the section under the capsule ---------- */
const hdr=$('#hdr'),sections=$$('main > section[data-theme]');
// a section's horizon edge is drawn above its box, over the section before it: the section starts, for the header,
// at the middle of its ridge (the edge's current height, as it rises)
const ridges=sections.map(s=>s.querySelector(':scope > .edge svg'));
let ticking=false;
function onScroll(){
  const probe=hdr.offsetHeight*.5;
  let theme='light',under=null;
  // the last section to have reached the probe is the one under the capsule
  // (a scene may ask for another theme under the capsule than its own: the Descent is light while the valley shows)
  sections.some((s,i)=>{
    let top=s.getBoundingClientRect().top;
    if(ridges[i]){const b=ridges[i].getBoundingClientRect();top=Math.min(top,b.top+b.height*.5);}
    if(top>probe)return true;
    theme=s.dataset.hdr||s.dataset.theme;under=s;return false;
  });
  if(hdr.dataset.theme!==theme)hdr.dataset.theme=theme;
  // the capsule takes Contact's brand navy, and the scrollbar's track the ground of the chapter at the top
  const sec=under?under.id:'';if(hdr.dataset.sec!==sec)hdr.dataset.sec=sec;
  if(root.dataset.ground!==theme)root.dataset.ground=theme;
  ticking=false;
}
const queueHeader=()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll);}};
addEventListener('scroll',queueHeader,{passive:true});
addEventListener('resize',queueHeader);
addEventListener('scrollend',onScroll);
d.addEventListener('hdrtheme',queueHeader);

/* ---------- the section in view: a copper dot under its link ---------- */
const navLinks=$$('#nav a');
if('IntersectionObserver' in window){
  const byId=new Map(navLinks.filter(a=>a.getAttribute('href').startsWith('#')).map(a=>[a.getAttribute('href').slice(1),a]));
  let current=null;
  const sio=new IntersectionObserver(es=>es.forEach(e=>{
    const a=byId.get(e.target.id);if(!a)return;
    if(e.isIntersecting){if(current&&current!==a)current.removeAttribute('aria-current');a.setAttribute('aria-current','true');current=a;}
    else if(current===a){a.removeAttribute('aria-current');current=null;}
  }),{rootMargin:'-45% 0px -54% 0px'});
  byId.forEach((a,id)=>{const s=d.getElementById(id);if(s)sio.observe(s);});
}

/* ---------- mobile menu ---------- */
const menuBtn=$('#menuBtn'),navWrap=$('.nav-wrap');
let lenis=null;
function openMenu(){navWrap.classList.add('open');hdr.classList.add('menu-open');
  menuBtn.setAttribute('aria-expanded','true');menuBtn.setAttribute('aria-label','Close menu');
  if(lenis)lenis.stop();d.body.style.overflow='hidden';
  // the menu opens at its top: focusing the first link straight away would otherwise scroll the menu under the bar
  // (review R-7)
  navWrap.scrollTop=0;setTimeout(()=>{navWrap.scrollTop=0;navLinks[0].focus({preventScroll:true});},60);}
function closeMenu(returnFocus){if(!navWrap.classList.contains('open'))return;
  navWrap.classList.remove('open');hdr.classList.remove('menu-open');
  menuBtn.setAttribute('aria-expanded','false');menuBtn.setAttribute('aria-label','Open menu');
  if(lenis)lenis.start();d.body.style.overflow='';if(returnFocus)menuBtn.focus();}
menuBtn.addEventListener('click',()=>navWrap.classList.contains('open')?closeMenu(true):openMenu());
// the dimmed page behind the open menu (the header's ::after) closes it
hdr.addEventListener('click',e=>{if(e.target===hdr)closeMenu(true);});
d.addEventListener('keydown',e=>{
  if(!navWrap.classList.contains('open'))return;
  if(e.key==='Escape'){closeMenu(true);return;}
  if(e.key==='Tab'){const ring=[menuBtn,...navLinks],i=ring.indexOf(d.activeElement);
    if(e.shiftKey&&i<=0){e.preventDefault();ring[ring.length-1].focus();}
    else if(!e.shiftKey&&i===ring.length-1){e.preventDefault();ring[0].focus();}}
});
matchMedia('(min-width: 1081px)').addEventListener('change',e=>{if(e.matches)closeMenu(false);});
onScroll(); // the header state is right from the first frame, not only after the first scroll

/* ---------- in-page links: smooth when allowed, and focus moves to the target for keyboard users ---------- */
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const id=a.getAttribute('href');if(id.length<2)return;
  const t=$(id);if(!t)return;e.preventDefault();closeMenu(false);
  if(lenis)lenis.scrollTo(id==='#top'?0:t,{duration:1.5});
  else t.scrollIntoView({behavior:reduce?'auto':'smooth'});
  const f=id==='#top'?$('#heroH'):t;f.setAttribute('tabindex','-1');f.focus({preventScroll:true});
  if(history.replaceState)history.replaceState(null,'',id);
}));

/* ---------- copy email ---------- */
const copyBtn=$('#copy'),copyStatus=$('#copyStatus');
copyBtn.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText('hq@aremca.net');copyBtn.textContent='Copied';copyStatus.textContent='Email address copied';}
  catch(err){const r=d.createRange();r.selectNodeContents($('#mail'));const s=getSelection();s.removeAllRanges();s.addRange(r);copyStatus.textContent='Email address selected';}
  setTimeout(()=>{copyBtn.textContent='Copy email';copyStatus.textContent='';},2200);
});

/* ---------- services: the read-line draws each row's top rule once the row is on screen ---------- */
const cols=$$('.svc-col');
if('IntersectionObserver' in window&&!reduce){
  const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');rio.unobserve(e.target);}}),{rootMargin:'0px 0px -14% 0px'});
  cols.forEach(r=>{r.style.setProperty('--d','.1s');rio.observe(r);});
}else cols.forEach(r=>r.classList.add('seen'));

/* ---------- management: with a mouse, each toned portrait turns to its colour original under the pointer ---------- */
// (added only where hover exists, so phones and tablets never download the colour copies, and only once the pointer
// first moves over the section, so a visit that never points at the team downloads none of them either)
const team=$('#management');
if(team&&matchMedia('(hover: hover) and (pointer: fine)').matches)team.addEventListener('pointerover',()=>{
  $$('.person .ph img[data-colour]').forEach(img=>{
    const c=img.cloneNode();c.removeAttribute('srcset');c.removeAttribute('sizes');c.src=img.dataset.colour;c.alt='';c.className='ph-c';c.loading='eager';c.removeAttribute('data-colour');img.after(c);
  });
},{once:true});

/* ---------- the funnel's digits, wrapped for their rise (the text is unchanged) ---------- */
$$('.fz-n').forEach(n=>{n.innerHTML=[...n.textContent.trim()].map((c,i)=>`<span class="d" style="--i:${i}">${c}</span>`).join('');});

if(!motion)return;

/* =================================== motion =================================== */
gsap.registerPlugin(ScrollTrigger);
if(window.SplitText)gsap.registerPlugin(SplitText);
const EXPO='expo.out';

if(window.Lenis){
  lenis=new Lenis({lerp:.1,wheelMultiplier:1,smoothWheel:true});
  window.aremcaLenis=lenis;
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- the horizon edge: the boundary's real elevation profile rises from flat as it scrolls up ---------- */
$$('.edge').forEach(edge=>{
  gsap.fromTo(edge,{'--rise':.06},{'--rise':1,ease:'none',scrollTrigger:{trigger:edge.parentElement,start:'top bottom',end:'top 30%',scrub:.4}});
});

/* ---------- section titles: each line rises from behind its own mask, once (SplitText) ---------- */
d.fonts.ready.then(()=>{
  if(!window.SplitText)return;
  // (each mask is padded below, css/style.css .line-mask, so descenders are not cut; the rise clears the padding)
  $$('#aboutH, #platformH, #tractionH, #licencesH, #servicesH, #teamH, .pw-text .h3, #contactH').forEach(el=>SplitText.create(el,{type:'lines',mask:'lines',linesClass:'line',autoSplit:true,onSplit(self){
    return gsap.from(self.lines,{yPercent:120,duration:1.15,ease:EXPO,stagger:.09,scrollTrigger:{trigger:el,start:'top 90%',once:true}});
  }}));
  ScrollTrigger.refresh();
});

/* ---------- reveals: each block fades up once (20px) as it arrives ---------- */
function reveal(sel,stagger,y){
  const els=$$(sel);if(!els.length)return;
  gsap.set(els,{autoAlpha:0,y:y||20});
  ScrollTrigger.batch(els,{start:'top 90%',once:true,onEnter:b=>gsap.to(b,{autoAlpha:1,y:0,duration:1,ease:EXPO,stagger:stagger||.08,overwrite:true})});
}
['.sec-head .kicker','.about-in .kicker','.sec-note','.sign','.svc-col','.person','.advisory .kicker','.approx','.lx-foot','.site',
  '.contact .kicker','.mailrow','.info > div','.foot'].forEach(s=>reveal(s));

/* ---------- the write head: the About statement's words wait in the quiet tone and settle in ink behind a passing
   copper glint, at most four words at a time (a fast scroll inks the rest at once) ---------- */
const fill=$('#fill');
fill.innerHTML=fill.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');
fill.classList.add('wh');
const words=$$('.w',fill);
let inked=0,glints=[];
const paintWords=p=>{
  const n=Math.round(p*words.length);if(n===inked)return;
  // at most two words carry the glint at once (each glint lasts 0.5s); any more are inked straight away
  const now=performance.now();glints=glints.filter(t=>now-t<500);
  const fresh=[];
  words.forEach((w,i)=>{
    const was=i<inked,is=i<n;if(was===is)return;
    if(is)fresh.push(w);else w.classList.remove('on','q');
  });
  const room=Math.max(0,2-glints.length);
  fresh.forEach((w,j)=>{
    const quick=j<fresh.length-room;
    w.style.setProperty('--d',quick?'0ms':(j-(fresh.length-room))*40+'ms');w.classList.toggle('q',quick);w.classList.add('on');
    if(!quick)glints.push(now);
  });
  inked=n;
};
ScrollTrigger.create({trigger:fill,start:'top 82%',end:'center 52%',scrub:true,onUpdate:s=>paintWords(s.progress)});


/* ---------- the funnel's cards tilt in once; each figure's digits rise behind a mask when their stage arrives ---------- */
const fzSteps=$$('.fz-step');
// (no translation and the hinge on the bottom edge: js/funnel.js measures the list's overflow to decide whether the
// stage fits, and a card pushed below its row would read as a stage that does not)
gsap.set(fzSteps,{autoAlpha:0,rotationX:12,transformPerspective:900,transformOrigin:'50% 100%'});
ScrollTrigger.batch(fzSteps,{start:'top 96%',once:true,onEnter:b=>gsap.to(b,{autoAlpha:1,rotationX:0,duration:.9,ease:EXPO,stagger:.1,overwrite:true})});

addEventListener('load',()=>ScrollTrigger.refresh());
})();
