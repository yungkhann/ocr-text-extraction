/* AREMCA - the licences map: Kazakhstan in relief with its border in copper and the four licences marked (the ground
 * is js/terrain.js). The licence buttons fly the camera to a site; pressing the selected one again returns to the
 * whole country.
 * Site positions come from the buttons' data-lat/data-lon, copied from studio/input/geo/licence-markers.json. They were
 * read off AREMCA's own map, so the page calls them approximate.
 * Tiers:
 *   - no JS, or no WebGL: the still (assets/terrain/still-*.webp, rendered from this map by tools/make-map-stills.mjs)
 *     above the list;
 *   - reduced motion: no entrance, and the camera cuts instead of flying;
 *   - otherwise: an entrance on first view (the ground fades up as the camera settles, the border lights, the sites
 *     appear in turn), then flights between sites.
 * It renders only while something moves; the selected site's slow pulse is CSS. */
(function(){
'use strict';
const d=document,lx=d.getElementById('lx'),T=window.AremcaTerrain;
if(!lx)return;
if(!T){lx.classList.add('lx-static');return;}
const host=lx.querySelector('.lx-map'),side=lx.querySelector('.lx-side'),list=lx.querySelector('.sites');
const head=lx.closest('section')&&lx.closest('section').querySelector('.sec-head');
// the still is the static tier's picture: while the terrain is live it leaves the page (hidden, the lazy image would
// never load), and fail() puts it back
const still=(host.querySelector('.lx-still')||host).closest('picture');
if(still)still.remove();
const placesEl=lx.querySelector('.lx-places'),pinsEl=lx.querySelector('.lx-pins');
const btns=[...lx.querySelectorAll('.site[data-marker]')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=T.clamp,ENTER=2600;

// geographic names only: the two cities at their centres, the other names set by hand inside their country or water
const PLACES=[
  ['Kazakhstan',48.6,66.2,'kz'],
  ['Astana',51.17,71.43,'city'],['Almaty',43.24,76.89,'city',1],
  ['Caspian Sea',42.3,50.6,'water'],['Lake Balkhash',45.55,74.4,'water'],
  ['Russia',56.3,74,'country'],['China',44.2,86.8,'country'],['Uzbekistan',40.6,63.8,'country'],
  ['Kyrgyzstan',41.5,74.9,'country'],['Turkmenistan',39.3,59.4,'country']
];
const sites=btns.map((b,i)=>{
  const el=d.createElement('div');el.className='lx-pin';el.style.setProperty('--i',i);
  el.innerHTML='<i></i><span></span>';el.lastChild.textContent=b.querySelector('.site-n').textContent;
  el.addEventListener('click',()=>select(b.dataset.marker));
  pinsEl.appendChild(el);
  return{id:b.dataset.marker,lat:+b.dataset.lat,lon:+b.dataset.lon,btn:b,el,label:el.lastChild};
});
// a city's name sits right of its dot, or left (flip) where the right is mountains and snow
const places=PLACES.map(([name,lat,lon,kind,flip])=>{
  const el=d.createElement('span');el.className='lx-pl lx-'+kind+(flip?' flip':'');el.textContent=name;placesEl.appendChild(el);
  return{name,lat,lon,kind,flip,el};
});

/* ---------- state ---------- */
let api=null,dirty=true,rect=null,fade=null,over=null,selected=null,view=null,flight=null,last=null;
let seen=false,t0=0,entered=reduce;
// fadeOver and fadeFocus: the ground's fades at the overview and while a site is selected (darker under the list);
// focus eases between them. block: the list column, which pins and names stay clear of
let fadeOver=null,fadeFocus=null,focus=0,lastT=0,block=null,headBlock=null;   // headBlock: the title, where it sits on the map
if(reduce)lx.classList.add('lx-in','lx-named');

function select(id){
  const s=id&&sites.find(x=>x.id===id);
  selected=s&&s!==selected?s:null;
  btns.forEach(b=>b.setAttribute('aria-pressed',String(!!selected&&b===selected.btn)));
  sites.forEach(x=>x.el.classList.toggle('on',x===selected));
  lx.classList.toggle('lx-focus',!!selected);
  lastT=0;
  const e=T.engine;
  if(!e)return;
  if(!e.owns(host))e.attach(host,ctl);
  if(dirty)return e.invalidate();
  const to=selected?selected.view:over;
  if(selected&&rect.w/15*e.dpr>T.texelsPerDegree*1.2)T.sharpen();
  if(reduce||!last){view=to;flight=null;}
  else{
    const far=Math.hypot(last.lon-to.lon,last.lat-to.lat);
    flight={a:last,b:to,t0:performance.now(),dur:clamp(1200+far*45,1200,2100),arc:selected&&last!==over?Math.min(.45,far/24):0};
  }
  e.invalidate();
}
btns.forEach(b=>b.addEventListener('click',()=>select(b.dataset.marker)));
// a card and its pin light each other (pointer or keyboard); on wide screens a copper leader joins them
const NS='http://www.w3.org/2000/svg',leadEl=d.createElementNS(NS,'svg');leadEl.setAttribute('class','lx-lead');leadEl.setAttribute('aria-hidden','true');
leadEl.innerHTML='<line/><circle r="2.5"/>';host.insertBefore(leadEl,host.querySelector('.lx-places'));
let lit=null;
function lead(){
  const s=lit||selected,ln=leadEl.firstChild,dot=leadEl.lastChild;
  const ok=!!(s&&s.q&&block&&s.el.style.visibility!=='hidden');
  leadEl.classList.toggle('on',ok);if(!ok)return;
  const m=host.getBoundingClientRect(),r=s.btn.getBoundingClientRect(),x1=r.left+r.width/2-m.left,y1=r.top-m.top-2;
  const dx=s.q.x-x1,dy=s.q.y-y1,len=Math.hypot(dx,dy)||1,x2=s.q.x-dx/len*15,y2=s.q.y-dy/len*15;
  ln.setAttribute('x1',x1.toFixed(1));ln.setAttribute('y1',y1.toFixed(1));ln.setAttribute('x2',x2.toFixed(1));ln.setAttribute('y2',y2.toFixed(1));
  dot.setAttribute('cx',x1.toFixed(1));dot.setAttribute('cy',y1.toFixed(1));
}
for(const s of sites){
  const on=v=>{s.el.classList.toggle('hl',v);s.btn.classList.toggle('hl',v);lit=v?s:(lit===s?null:lit);lead();};
  s.btn.addEventListener('pointerenter',()=>on(true));s.btn.addEventListener('pointerleave',()=>on(false));
  s.btn.addEventListener('focus',()=>on(true));s.btn.addEventListener('blur',()=>on(false));
  s.el.addEventListener('pointerenter',()=>on(true));s.el.addEventListener('pointerleave',()=>on(false));
}
// the sharper texture starts loading when a visitor reaches for the list, so its upload lands before the flight, not in it
const intent=()=>{const e=T.engine;if(e&&rect&&rect.w/15*e.dpr>T.texelsPerDegree*1.2)T.sharpen();};
list.addEventListener('pointerenter',intent);list.addEventListener('focusin',intent);pinsEl.addEventListener('pointerenter',intent,true);

/* ---------- layout ---------- */
// on wide screens the four cards stand on the map's foot: the camera centres Kazakhstan in the part above them, the
// ground fades out under them and towards the section's top, and pins and names keep clear of them. Narrower, the
// cards follow the map and the whole map is free
function measure(){
  const W=host.clientWidth,H=host.clientHeight,m=host.getBoundingClientRect();
  const overlay=side.offsetParent!==null&&getComputedStyle(side).position==='absolute';
  if(overlay){
    // the cards (with their legend) stand on the map's foot and, where it is set on the map, the title on its top
    const l=list.getBoundingClientRect(),s=side.getBoundingClientRect(),top=s.top-m.top;
    const hr=head?head.getBoundingClientRect():null,hb=hr&&hr.bottom>m.top&&hr.top<m.top+H*.5?hr.bottom-m.top+18:0;
    // (clear of the capsule when the map fills the window)
    const hd=d.getElementById('hdr'),cap=hd?hd.offsetHeight+14:H*.05,y0=Math.max(H*.05,cap,hb);
    rect={x:12,y:y0,w:W-24,h:Math.max(220,top-y0-24)};
    fadeOver={x0:-1,x1:W+1,y0:0,y1:top+H*.08,l:1,r:1,t:Math.max(H*.14,hb*.9),b:H*.2};
    fadeFocus={...fadeOver,y1:top+H*.04};
    block=[l.left-m.left-10,top-14,l.right-m.left+10,s.bottom-m.top+10];
    headBlock=hb?[hr.left-m.left-10,hr.top-m.top-10,hr.right-m.left+10,hb]:null;
  }else{
    rect={x:12,y:H*.08,w:W-24,h:H*.8};
    fadeOver=fadeFocus={x0:-1,x1:W+1,y0:0,y1:H,l:1,r:1,t:H*.12,b:H*.16};
    block=null;headBlock=null;
  }
  mixFade();
  for(const p of places){p.w=p.el.offsetWidth;p.h=p.el.offsetHeight;}
  for(const s of sites){s.w=s.label.offsetWidth;}
}
const OVER={lat:48.1,lon:67.3,tilt:24,heading:0};
function views(e){
  measure();
  over={...OVER,dist:e.fit(OVER,T.KZ_OUTLINE,rect,.94,.92)};
  for(const s of sites){
    const v={lat:s.lat,lon:s.lon,tilt:40,heading:0},box=[[s.lon-7.5,s.lat],[s.lon+7.5,s.lat],[s.lon,s.lat-3.4],[s.lon,s.lat+3.4]];
    s.view={...v,dist:e.fit(v,box,rect,1,1)};
  }
  view=selected?selected.view:over;flight=null;
}
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
function mixFade(){const k=T.ease.inOut(focus);fade={};for(const key in fadeOver)fade[key]=fadeOver[key]+(fadeFocus[key]-fadeOver[key])*k;}
// the ground's opacity at a point of the map (the same fades as the shader)
const alphaAt=(x,y)=>smooth(fade.x0,fade.x0+fade.l,x)*smooth(fade.x1,fade.x1-fade.r,x)*smooth(fade.y0,fade.y0+fade.t,y)*smooth(fade.y1,fade.y1-fade.b,y);

/* ---------- the map, as js/terrain.js drives it ---------- */
const ctl={
  live:()=>true,
  attach(e){api=e;},
  frame(e){
    api=e;
    if(dirty){views(e);dirty=false;}
    const now=performance.now(),U=e.U;
    let moving=false,v=view;
    // the ground's foot fades a little higher while a site is selected, and settles back on the way back
    const to=selected?1:0;
    if(focus!==to){focus=reduce?to:clamp(focus+(to?1:-1)*(lastT?Math.min(now-lastT,50):16)/700);mixFade();moving=true;}
    lastT=now;
    if(flight){
      const k=clamp((now-flight.t0)/flight.dur),m=T.ease.inOut(k);
      v=T.mixView(flight.a,flight.b,m);v.dist*=1+flight.arc*Math.sin(Math.PI*m);
      if(k<1)moving=true;else{flight=null;view=v=selected?selected.view:over;}
    }
    // the entrance: waits off screen, then runs once
    let p=1;
    if(!entered){
      if(!seen)p=0;
      else{if(!t0)t0=now;p=clamp((now-t0)/ENTER);if(p>=1)entered=true;else moving=true;}
      if(p>.42)lx.classList.add('lx-in');
      if(p>.62)lx.classList.add('lx-named');
      const k=T.ease.out(p);
      v={...v,dist:v.dist*(1+.22*(1-k)),tilt:v.tilt-9*(1-k),heading:(v.heading||0)+4*(1-k)};
    }
    U.uReveal.value=T.ease.out(clamp(p/.5));
    U.uBorder.value=smooth(.25,.55,p);
    U.uMono.value=0;U.uNeighbour.value=1;U.uContour.value=0;U.uScanOn.value=0;U.uOther.value=.85;U.uLift.value=.05;
    U.uRect.value.set(fade.x0,fade.y0,fade.x1,fade.y1);U.uFeather.value.set(fade.l,fade.r,fade.t,fade.b);
    e.place(v,rect);last=v;
    return moving;
  },
  // pins and names follow the ground, clear of the list; a site's name takes the first free side of its pin (right,
  // left, above, below) or, with none free, gives way (the selected site's never does); a place name gives way to a
  // pin, a site's name, a higher-ranked name, or the faded edges
  after(e){
    const {w,h}=e.size,boxes=[block,headBlock].filter(Boolean),hit=(b)=>boxes.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]);
    const order=selected?[selected,...sites.filter(s=>s!==selected)]:sites;
    for(const s of order){
      const q=e.project(s.lat,s.lon);
      const show=!!q&&q.x>-20&&q.x<w+20&&q.y>-20&&q.y<h+20&&alphaAt(q.x,q.y)>.3&&(s===selected||!hit([q.x-6,q.y-6,q.x+6,q.y+6]));
      s.el.style.visibility=show?'':'hidden';if(!show){s.q=null;continue;}
      s.q=q;s.el.style.transform=`translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`;
      boxes.push([q.x-12,q.y-12,q.x+12,q.y+12]);
    }
    const fits=b=>b[0]>8&&b[2]<w-8&&b[1]>4&&b[3]<h-4;
    for(const s of order){
      if(!s.q)continue;
      const {x,y}=s.q,at={r:[x+16,y-10,x+16+s.w,y+10],l:[x-16-s.w,y-10,x-16,y+10],u:[x-s.w/2,y-36,x+s.w/2,y-16],d:[x-s.w/2,y+16,x+s.w/2,y+36]};
      let k=['r','l','u','d'].find(k=>fits(at[k])&&!hit(at[k]));
      if(!k&&s===selected)k=at.r[2]<w-8?'r':'l';
      s.el.classList.toggle('flip',k==='l');s.el.classList.toggle('up',k==='u');s.el.classList.toggle('down',k==='d');s.el.classList.toggle('mute',!k);
      if(k)boxes.push(at[k]);
    }
    for(const p of places){
      const q=e.project(p.lat,p.lon);
      let ok=!!q;
      if(ok){
        const b=p.kind!=='city'?[q.x-p.w/2,q.y-p.h/2,q.x+p.w/2,q.y+p.h/2]:p.flip?[q.x-p.w,q.y-p.h/2,q.x+4,q.y+p.h/2]:[q.x-4,q.y-p.h/2,q.x+p.w,q.y+p.h/2];
        ok=b[0]>6&&b[2]<w-6&&b[1]>6&&b[3]<h-6&&alphaAt(b[0],q.y)>.55&&alphaAt(b[2],q.y)>.55&&!hit(b);
        if(ok){boxes.push(b);p.el.style.transform=`translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`;}
      }
      p.el.classList.toggle('off',!ok);
    }
    lead();
  },
  fail(){lx.classList.add('lx-static');if(still)host.insertBefore(still,host.firstChild);}
};

/* ---------- start ---------- */
new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting&&!seen){seen=true;if(api&&api.owns(host))api.invalidate();}},{threshold:.3}).observe(host);
addEventListener('resize',()=>{dirty=true;});
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(()=>{dirty=true;if(api&&api.owns(host))api.invalidate();});
T.register(host,ctl);
})();
