/* TEMPORARY - the funnel lab's switcher (2026-11-05). Each picture is ?fx=<name>; switching reloads the page at the
 * same point in the funnel. Remove with lab/ and funnel-lab.html. */
(function(){
'use strict';
const d=document,KEY='fzlab-offset',MIN='fzlab-min';
const now=d.documentElement.getAttribute('data-fx')||'current';
const OPTS=[
  ['current','Current: dots','The live page as it is: 174 dots light up in a wave, 19 take a ring, four lift out'],
  ['sieve','1 · Sieve','Grains rain onto a mesh and pile up; 19 fall through to a finer screen, then 4 to the floor'],
  ['strata','2 · Strata','Layers settle into a column; the rest fade to a ghost as 19 drop and compact; 4 become named bands'],
  ['scale','3 · Scale','A survey ruler of 174 ticks under a drum counter; the rest fall away, 19 close up, 4 rise as pins'],
  ['tally','4 · Tally','174 pencil marks in fives, as in a field notebook; 155 fade, 19 stay, 4 lift out and are named'],
  ['index','5 · Index cards','The archive drawer: 174 cards filed in, 19 drawn up and flagged, 4 come out as record cards'],
  ['needles','6 · Needles','Magnetometer needles at random until a copper survey line passes and they swing into line'],
  ['dial','7 · Dial','A survey instrument\u2019s bezel: 174 graduations turn, 19 slide in, 4 take the cardinal points'],
  ['flight','8 · Flight plan','An aircraft flies the survey lines back and forth; each target appears as it is passed'],
  ['flap','9 · Split-flap','A mechanical board: the figure flips 174, 19, 4, then the names flip in letter by letter'],
  ['numeral','10 · Numeral','174 dots gather into the figure 174; 19 regroup as 19; the four take the corners of a copper 4'],
  ['polars','11 · Thin section','Grains under crossed polars: the stage turns, 155 go dark, 19 stay lit, 4 turn copper'],
  ['focus','12 · Focus pull','The dot field comes into focus, then the focus racks onto the 19, then onto the four']
];
const panel=d.createElement('aside');panel.className='lab';panel.setAttribute('aria-label','Funnel lab options');
panel.innerHTML=`<p class="lab-h"><span>Funnel lab · temporary</span><button type="button" class="lab-min" aria-expanded="true">Hide</button></p>
<div class="lab-body">${OPTS.map(([k,t,s],i)=>`<button type="button" class="lab-o" data-k="${k}" aria-pressed="${k===now}"><b>${i||'·'}</b><span>${t}</span><small>${s}</small></button>`).join('')}
<p class="lab-f"><span>Options 1–12 use the new layout: heading and figures together</span></p></div>`;
d.body.append(panel);
const fz=d.getElementById('fz'),fzTop=()=>fz.getBoundingClientRect().top+scrollY;
const go=v=>{
  try{sessionStorage.setItem(KEY,String(Math.round(scrollY-fzTop())));}catch(e){}
  const u=new URL(location.href);u.searchParams.delete('v');if(v&&v!=='current')u.searchParams.set('fx',v);else u.searchParams.delete('fx');location.href=u.toString();
};
panel.querySelectorAll('.lab-o').forEach(b=>b.addEventListener('click',()=>go(b.dataset.k)));
const mb=panel.querySelector('.lab-min');
const setMin=m=>{panel.classList.toggle('min',m);mb.textContent=m?'Lab':'Hide';mb.setAttribute('aria-expanded',String(!m));try{sessionStorage.setItem(MIN,m?'1':'');}catch(e){}};
mb.addEventListener('click',()=>setMin(!panel.classList.contains('min')));
try{if(sessionStorage.getItem(MIN))setMin(true);}catch(e){}
// open at the funnel (or where the last switch left it), once the page has laid out
addEventListener('load',()=>setTimeout(()=>{
  let off=0;try{const s=sessionStorage.getItem(KEY);if(s!==null)off=+s;}catch(e){}
  const y=Math.max(0,fzTop()+off);
  if(window.aremcaLenis)window.aremcaLenis.scrollTo(y,{immediate:true,force:true});else scrollTo(0,y);
},300));
})();
