/* AREMCA - page effects: preloader, Lenis smooth scroll, reveals, gold ribbon, word fill,
 * parallax, counters, card tilt, globe activation. Respects prefers-reduced-motion. */
(function(){
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const vh=()=>innerHeight;

/* ---- reveal setup: only things below the first screen wait for their entrance ---- */
const revealEls=$$('.rv,.big,.talk');
revealEls.forEach(el=>{const r=el.getBoundingClientRect();if(!RM&&r.top>vh()*0.92)el.classList.add('pending');});
const hero=$('#heroH');if(!RM)hero.classList.add('pending');
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');io.unobserve(e.target);}});},{rootMargin:'0px 0px -12% 0px'});
revealEls.forEach(el=>{if(el.classList.contains('pending'))io.observe(el);});
// staggered cards
$$('.cards,.team,.stats').forEach(g=>[...g.children].forEach((c,i)=>c.style.transitionDelay=(i*0.09)+'s'));

/* ---- preloader ---- */
const pre=$('#pre'),num=pre.querySelector('.num'),bar=pre.querySelector('.bar i');
function finish(){pre.classList.add('out');setTimeout(()=>{hero.classList.remove('pending');},250);setTimeout(()=>pre.remove(),1200);}
if(RM){pre.remove();hero.classList.remove('pending');}
else{const t0=performance.now(),D=1500;
  (function tick(t){const k=clamp((t-t0)/D,0,1),e=1-Math.pow(1-k,3),n=Math.round(e*100);
    num.textContent=String(n).padStart(3,'0');bar.style.transform=`scaleX(${e})`;
    if(k<1)requestAnimationFrame(tick);else{pre.classList.add('done');setTimeout(finish,520);}})(t0);}

/* ---- smooth scroll ---- */
let lenis=null;
if(!RM&&window.Lenis){lenis=new Lenis({lerp:.085,smoothWheel:true});
  // safety net: if smooth scrolling ever swallows the wheel without moving, fall back to native scrolling
  let wheels=0;addEventListener('wheel',e=>{if(!lenis||e.target.closest('[data-lenis-prevent]'))return;
    if(++wheels>=4&&lenis.targetScroll===0&&scrollY===0&&e.deltaY>0){lenis.destroy();lenis=null;}},{passive:true});}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');const t=id==='#top'?document.body:$(id);if(!t)return;e.preventDefault();
  if(lenis)lenis.scrollTo(t,{offset:-70,duration:1.4});else t.scrollIntoView({behavior:RM?'auto':'smooth'});
  $('#nav').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');}));
$('#menuBtn').addEventListener('click',()=>{const o=$('#nav').classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',o);});

/* ---- word fill ---- */
const fill=$('#fill');fill.innerHTML=fill.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');
const words=[...fill.querySelectorAll('.w')];
if(RM)words.forEach(w=>w.classList.add('on'));

/* ---- ribbon ---- */
const zone=$('#zone'),rp=$('#ribbonPath'),svg=$('#ribbon');let rLen=1;
function buildRibbon(){const w=zone.clientWidth,h=zone.clientHeight;svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
  const P=(x,y)=>`${(x*w).toFixed(1)} ${(y*h).toFixed(1)}`;
  const d=`M ${P(-.08,.02)} C ${P(.35,-.02)} ${P(.78,.06)} ${P(.86,.18)} S ${P(.62,.42)} ${P(.4,.36)} S ${P(.18,.2)} ${P(.34,.14)} S ${P(1.02,.3)} ${P(.9,.56)} S ${P(.1,.62)} ${P(.08,.8)} S ${P(.6,1.02)} ${P(1.1,.96)}`;
  rp.setAttribute('d',d);rp.setAttribute('stroke-width',w<600?18:34);rLen=rp.getTotalLength();rp.style.strokeDasharray=rLen;rp.style.strokeDashoffset=RM?0:rLen;}
buildRibbon();new ResizeObserver(buildRibbon).observe(zone);

/* ---- marquees ---- */
const mqs=$$('.mq').map(el=>{el.innerHTML+=el.innerHTML+el.innerHTML;return{el,x:0,speed:+el.dataset.speed};});

/* ---- card tilt ---- */
if(!RM&&matchMedia('(hover:hover)').matches)$$('.tilt').forEach(c=>{
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform=`perspective(900px) rotateX(${(-y*7).toFixed(2)}deg) rotateY(${(x*9).toFixed(2)}deg) translateY(-4px)`;});
  c.addEventListener('pointerleave',()=>c.style.transform='');});

/* ---- hero media follows the cursor ---- */
const heroBg=$('#heroBg'),mImg=heroBg.querySelector('img');let mx=0,my=0,cmx=0,cmy=0;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;});

/* ---- counters ---- */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting||RM)return;cio.unobserve(e.target);const b=e.target,to=+b.dataset.count,pre=b.dataset.pre||'',post=b.dataset.post||'',t0=performance.now();
  (function step(t){const k=clamp((t-t0)/1600,0,1),v=Math.round(to*(1-Math.pow(1-k,4)));b.textContent=pre+v+post;if(k<1)requestAnimationFrame(step);})(t0);}),{threshold:.6});
$$('[data-count]').forEach(b=>cio.observe(b));

/* ---- copy ---- */
const cp=$('#copy');cp.addEventListener('click',()=>{const sel=()=>{const r=document.createRange();r.selectNodeContents($('#mail'));const s=getSelection();s.removeAllRanges();s.addRange(r);};
  try{navigator.clipboard.writeText('hq@aremca.net').then(()=>{cp.textContent='Copied';setTimeout(()=>cp.textContent='Copy email',1800);},sel);}catch(e){sel();}});

/* ---- one loop for every scroll effect ---- */
const hdr=$('#hdr'),globe=$('#globe'),bandBg=$('#bandBg'),pars=$$('.par img');
/* ---- globe takes the wheel only after a click, so the page never gets stuck on it ---- */
const gnote=$('#gnote');
const touchUI=matchMedia('(hover:none)').matches;
const idleNote=touchUI?'Tap the globe to explore':'Click the globe to zoom with scroll',liveNote=touchUI?'Drag to rotate · pinch to zoom':'Scroll to zoom · move away to release';
gnote.textContent=idleNote;
const gOn=()=>{globe.classList.add('active');globe.setAttribute('data-lenis-prevent','');gnote.textContent=liveNote;};
const gOff=()=>{globe.classList.remove('active');globe.removeAttribute('data-lenis-prevent');gnote.textContent=idleNote;};
globe.addEventListener('pointerdown',gOn);
globe.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')gOff();});
document.addEventListener('pointerdown',e=>{if(!globe.contains(e.target))gOff();});
new IntersectionObserver(es=>{if(!es[0].isIntersecting)gOff();}).observe(globe);

let lastY=scrollY,vel=0,prevT=performance.now();
function loop(t){
  if(lenis)lenis.raf(t);
  const dt=Math.min((t-prevT)/1000,.05);prevT=t;
  const y=scrollY,dy=y-lastY;lastY=y;vel+=(dy/Math.max(dt,.001)-vel)*.15;
  const H=vh();
  hdr.classList.toggle('solid',y>40);
  if(Math.abs(dy)>2)hdr.classList.toggle('hide',dy>0&&y>300&&!$('#nav').classList.contains('open'));

  if(!RM){
    // hero background: sinks slower than the page and drifts with the cursor
    cmx+=(mx-cmx)*.06;cmy+=(my-cmy)*.06;
    const hb=heroBg.getBoundingClientRect(),p=clamp(-hb.top/hb.height,0,1);
    mImg.style.transform=`translate3d(${(-cmx*22).toFixed(1)}px,${(p*hb.height*.35-cmy*14).toFixed(1)}px,0) scale(${(1+p*.08).toFixed(4)})`;

    // ribbon draws with scroll through its zone
    const zr=zone.getBoundingClientRect(),zp=clamp((H*0.75-zr.top)/(zr.height),0,1);
    rp.style.strokeDashoffset=(rLen*(1-zp)).toFixed(1);

    // word fill
    const fr=fill.getBoundingClientRect(),fp=clamp((H*0.85-fr.top)/(H*0.55),0,1),on=Math.round(fp*words.length);
    for(let i=0;i<words.length;i++)words[i].classList.toggle('on',i<on);

    // marquees speed up with scroll velocity and follow its direction
    const dir=vel<-5?-1:1,boost=Math.min(Math.abs(vel)*.35,900);
    for(const m of mqs){const half=m.el.scrollWidth/3;m.x-=(m.speed+Math.sign(m.speed)*boost)*dir*dt;if(m.x<-half)m.x+=half;if(m.x>0)m.x-=half;m.el.style.transform=`translate3d(${m.x.toFixed(1)}px,0,0)`;}

    // globe card opens up as it arrives
    const gr=globe.getBoundingClientRect(),gp=clamp((H-gr.top)/(H*0.8),0,1);
    globe.style.transform=`scale(${(0.88+0.12*gp).toFixed(4)})`;globe.style.borderRadius=(48-30*gp).toFixed(1)+'px';

    // image parallax
    for(const im of pars){const b=im.parentElement.getBoundingClientRect(),q=clamp((H-b.top)/(H+b.height),0,1);im.style.transform=`translate3d(0,${((q-.5)*-14).toFixed(2)}%,0)`;}
    const br=bandBg.parentElement.getBoundingClientRect(),bq=clamp((H-br.top)/(H+br.height),0,1);bandBg.style.transform=`translate3d(0,${((bq-.5)*-18).toFixed(2)}%,0)`;
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
})();
