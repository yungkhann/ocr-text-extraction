/* AREMCA - page choreography (2026-11-05; stakeholder revision 2026-11-23: a photograph hero, no pinned Descent).
 * Works in three tiers:
 *   - no JS: every section is visible in its static flow layout (see css/style.css);
 *   - reduced motion or no GSAP: menu, copy email, the header and the active link work; nothing moves; the horizon
 *     edges are static profiles;
 *   - full motion: Lenis smooth scroll, the About horizon edge rising from flat, every title rising line by line from
 *     behind masks, the read-line drawing the service rules, fade-ups for the site cards, the board and the close, and
 *     the funnel's tilting cards and rising digits.
 * Text is always shown fully inked, and nothing that moves is ever hidden from the keyboard or a screen reader: the
 * reveals change opacity and transform only (audit A11Y-01 and MOT-01, 2026-11-11).
 * The scenes with their own scripts follow the scroll position themselves and need neither GSAP nor Lenis: the licences
 * map (js/licences.js on js/terrain.js) and the traction funnel (js/funnel.js). */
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

/* ---------- remote sensing: one map layer at a time; the pressed button names it, the caption says what it shows ---------- */
$$('[data-layers]').forEach(box=>{
  const maps=$$('.m-maps img',box),btns=$$('.m-switch button',box),note=$('.m-note',box.closest('figure'));
  btns.forEach((b,i)=>b.addEventListener('click',()=>{
    maps.forEach((m,j)=>{m.classList.toggle('is-on',j===i);j===i?m.removeAttribute('aria-hidden'):m.setAttribute('aria-hidden','true');});
    btns.forEach((o,j)=>o.setAttribute('aria-pressed',String(j===i)));
    if(note)note.textContent=maps[i].dataset.note;
  }));
});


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
  // (a name rises with its portrait, not when its own line reaches the trigger: on a phone the portrait is a screen
  // tall and the name used to lag behind it, audit MOB-01)
  $$('#aboutH, #archivesH, #platformH, #evaluateH, #tractionH, #licencesH, #teamH, .pw-text .h3, #contactH').forEach(el=>SplitText.create(el,{type:'lines',mask:'lines',linesClass:'line',autoSplit:true,onSplit(self){
    return gsap.from(self.lines,{yPercent:120,duration:1.15,ease:EXPO,stagger:.09,scrollTrigger:{trigger:el.closest('.person')||el,start:'top 90%',once:true}});
  }}));
  ScrollTrigger.refresh();
});

/* (no block reveals: every block is in place from the first paint. The page's motion is the hero's settle, the
   section titles' line rise, the horizon edges and the funnel; one identical fade-up on every block was cut on
   2026-12-02, slop sweep "identical entrance motion") */

/* ---------- the funnel's cards tilt in once; each figure's digits rise behind a mask when their stage arrives ---------- */
const fzSteps=$$('.fz-step');
// (no translation and the hinge on the bottom edge: js/funnel.js measures the list's overflow to decide whether the
// stage fits, and a card pushed below its row would read as a stage that does not; opacity, not autoAlpha, so the
// figures stay in the accessibility tree)
gsap.set(fzSteps,{opacity:0,rotationX:12,transformPerspective:900,transformOrigin:'50% 100%'});
ScrollTrigger.batch(fzSteps,{start:'top 96%',once:true,onEnter:b=>gsap.to(b,{opacity:1,rotationX:0,duration:.9,ease:EXPO,stagger:.1,overwrite:true})});

addEventListener('load',()=>ScrollTrigger.refresh());
})();
