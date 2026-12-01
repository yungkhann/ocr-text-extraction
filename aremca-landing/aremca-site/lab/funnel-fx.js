/* TEMPORARY - funnel lab (2026-11-05): four other pictures for the traction funnel, chosen with ?fx= in
 * funnel-lab.html. The stage, list, track, tiers and score are js/funnel.js's (174 -> 19 -> 4, the list switching at the
 * same points; which items are chosen comes from the same fixed seed and means nothing on its own). Only the picture
 * changes:
 *   sieve   grains rain onto a mesh and pile up; 19 fall through to a finer screen; 4 fall to the floor and are named;
 *   strata  layers settle into a column, bottom first; 155 fade to a ghost of the column while the 19 drop and compact
 *           (the height stays in proportion); the 4 become named copper bands;
 *   scale   a survey ruler of 174 ticks under a drum counter; 155 ticks fall away and the 19 close up (the length stays
 *           in proportion); 4 rise as named pins. The counter changes digit by digit, never through other numbers;
 *   tally   174 pencil marks in fives; 155 fade, 19 stay; 4 lift out into a row, turn copper and are named;
 *   index   the archive's card drawer: 174 cards filed in; 19 drawn up and flagged; 4 come out as record cards;
 *   needles magnetometer needles at random until a copper survey line passes and they swing (damped) onto a bearing;
 *           19 stay charged; 4 settle into pins;
 *   dial    a survey instrument's bezel of 174 graduations; 19 slide in to the middle ring; 4 take the cardinal points;
 *   flight  an aircraft flies the survey lines back and forth and each target appears as it is passed; 19 take a
 *           ring; 4 lift out as pins;
 *   flap    a split-flap board: the figure flips 174 -> 19 -> 4, then the four names flip in letter by letter;
 *   numeral 174 dots gather into the figure 174; 19 regroup as a coarser 19; the four take the corners of a copper 4;
 *   polars  a thin section under crossed polars: the stage turns, 155 grains go dark, 19 stay lit, 4 turn copper;
 *   focus   the dot field comes into focus; the focus racks onto the 19, then onto the four, named where they stand.
 * ?fx=current loads js/funnel.js as it is. Remove with lab/ and funnel-lab.html. */
(function(){
'use strict';
const d=document,root=d.documentElement,FX=root.getAttribute('data-fx')||'current';
if(FX==='current'){const s=d.createElement('script');s.src='js/funnel.js';d.body.append(s);return;}
const nav=navigator,fz=d.getElementById('fz');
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
const out3=t=>1-Math.pow(1-t,3);
const ramp=(p,a,b)=>ease(clamp((p-a)/(b-a)));
const lerp=(a,b,t)=>a+(b-a)*t;
const mix=(c1,c2,t)=>c1.map((v,k)=>lerp(v,c2[k],t));
// a body let go at y0 that lands at y1: gravity for most of the time, then two small bounces that die away
const drop=(u,y0,y1,b)=>{if(u<=0)return y0;const F=.82;if(u<F){const k=u/F;return y0+(y1-y0)*k*k;}const v=(u-F)/(1-F);return y1-b*Math.abs(Math.sin(v*Math.PI*2))*(1-v)*(1-v);};

/* ---------- the items: 174 targets, 19 of them explored, 4 of those the priority sites (as js/funnel.js) ---------- */
const TOTAL=174,EXPLORED=19,PRIORITY=4;
const gen=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const rnd=gen(20261031),look=gen(1105); // the second seed only shapes the drawing (jitter, order), never the selection
const items=[...Array(TOTAL)].map((_,i)=>({i,kind:0,j:rnd()}));
(()=>{
  const kept=[];
  for(const m of [...items].sort((a,b)=>a.j-b.j))if(kept.length<EXPLORED&&kept.every(k=>Math.abs(k-m.i)>=5))kept.push(m.i);
  kept.sort((a,b)=>a-b).forEach(i=>{items[i].kind=1;});
  [2,7,12,16].forEach(k=>{items[kept[k]].kind=2;});
})();
items.forEach(m=>{m.a=look();m.b=look();m.c=look();});

/* ---------- the score (as js/funnel.js) ---------- */
const HOLD=[.3,.62,.95],SWITCH=[.36,.68];
const stageAt=p=>p<SWITCH[0]?0:p<SWITCH[1]?1:2;
const score=p=>({reveal:ramp(p,.03,.27),select:ramp(p,.38,.56),lift:ramp(p,.7,.84),pulse:clamp((p-.82)/.14),names:ramp(p,.83,.9)});

/* ---------- drawing helpers ---------- */
const INK=[232,237,242],CU=[229,161,109],RING=[200,121,69],GROUND=[6,20,38],KEYC=[169,182,207],KEYH=26;
const rgba=(c,a)=>`rgba(${c.map(Math.round).join(',')},${clamp(a).toFixed(3)})`;
const dot=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,7);};
// the licences map's pin: a copper dot on a ground disc, its ring, and one pulse when the four arrive
function pin(x,y,e,S){
  ctx.fillStyle=rgba(GROUND,.85*e);dot(x,y,7);ctx.fill();
  ctx.fillStyle=rgba(CU,e);dot(x,y,5);ctx.fill();
  ctx.lineWidth=1.25;ctx.strokeStyle=rgba(RING,.8*e);dot(x,y,11);ctx.stroke();
  if(S.pulse>0&&S.pulse<1&&e>.99){ctx.strokeStyle=rgba(CU,.7*(1-S.pulse));dot(x,y,11+24*S.pulse);ctx.stroke();}
}

/* ---------- sieve ---------- */
const SIEVE={key:'Each grain is one target',
  layout(f){
    const top=f.y+KEYH+6,gh=f.h-KEYH-6,cx=f.x+f.w/2;
    const y1=top+gh*.5,y2=top+gh*.76,y3=top+gh*.95;
    const w1=Math.min(f.w*.94,gh*1.8),w2=w1*.4,w3=Math.min(f.w*.94,w1*.98);
    const s=clamp(w1/30,5,30),R=clamp(s*.3,1.6,6.5);
    Object.assign(this,{top,gh,cx,y1,y2,y3,w1,w2,w3,s,R});
    // a pile on a screen: the lattice places with the least height plus slope (about the angle of repose of dry sand)
    const mound=(n,w,base,sp)=>{const pts=[];for(let r=0;r<48;r++){const y=base-sp*.55-r*sp*.866,off=(r%2)*sp/2;for(let x=-w/2+sp/2+off;x<=w/2-sp/2+1e-6;x+=sp)pts.push({x:cx+x,y,p:r*sp*.866+.58*Math.abs(x)});}pts.sort((a,b)=>a.p-b.p);return pts.slice(0,n);};
    const p1=mound(TOTAL,w1*.96,y1,s);
    // the lowest places fill first, so the pile builds up from the mesh; the explored grains are all through it
    [...items].sort((a,b)=>a.a-b.a).forEach((m,k)=>{const q=p1[k];m.x1=q.x;m.y1=q.y;m.o1=k/TOTAL;m.x0=q.x+(m.b-.5)*s*3;m.y0=top-14-m.c*gh*.14;});
    const ex=items.filter(m=>m.kind>0).sort((a,b)=>a.x1-b.x1);
    const p2=mound(EXPLORED,w2*.9,y2,s*1.15).sort((a,b)=>a.x-b.x||b.y-a.y);
    ex.forEach((m,k)=>{m.x2=p2[k].x;m.y2=p2[k].y;});
    [...ex].sort((a,b)=>b.y1-a.y1).forEach((m,k)=>{m.o2=k/EXPLORED;}); // the lowest in the pile fall first
    this.pr=items.filter(m=>m.kind===2).sort((a,b)=>a.x2-b.x2);
    this.pr.forEach((m,k)=>{m.x3=cx-w3/2+w3*(k+.5)/PRIORITY;m.y3=y3-6;m.o3=k/PRIORITY;});
  },
  draw(S){
    const {cx,y1,y2,y3,w1,w2,w3,R,s}=this,A=ramp(S.reveal,0,.25);
    // the hopper: walls and floor as hairlines, the two screens as a dashed mesh
    ctx.lineWidth=1;ctx.strokeStyle=rgba(INK,.16*A);ctx.beginPath();
    const ox=w2*.18,oy=y2+(y3-y2)*.42;
    ctx.moveTo(cx-w1/2,y1);ctx.lineTo(cx-w2/2,y2);ctx.lineTo(cx-ox,oy);ctx.moveTo(cx+w1/2,y1);ctx.lineTo(cx+w2/2,y2);ctx.lineTo(cx+ox,oy);
    ctx.moveTo(cx-w3/2,y3);ctx.lineTo(cx+w3/2,y3);ctx.stroke();
    ctx.setLineDash([2,4]);ctx.strokeStyle=rgba(INK,.45*A);ctx.beginPath();
    ctx.moveTo(cx-w1/2,y1);ctx.lineTo(cx+w1/2,y1);ctx.moveTo(cx-w2/2,y2);ctx.lineTo(cx+w2/2,y2);ctx.stroke();ctx.setLineDash([]);
    const pins=[];
    for(const pass of [0,1,2])for(const m of items){
      if(m.kind!==pass)continue;
      const u0=clamp((S.reveal*1.25-m.o1)/.25);if(u0<=0)continue;
      let x=lerp(m.x0,m.x1,out3(clamp(u0/.82))),y=drop(u0,m.y0,m.y1,s*.35),r=R,al=.88*clamp(u0*5),c=INK;
      if(m.kind===0)al*=1-.66*S.select-.1*S.lift;
      else{
        const u1=clamp((S.select-m.o2*.35)/.65);
        if(u1>0){x=lerp(m.x1,m.x2,out3(clamp(u1/.82)));y=drop(u1,m.y1,m.y2,s*.3);r=R*(1+.35*u1);}
        if(m.kind===1)al*=1-.55*S.lift;
        else{
          // through the outlet, onto the floor, then rolling out to its place
          const u2=clamp((S.lift-m.o3*.3)/.7),fu=clamp(u2/.6),ru=clamp((u2-.6)/.4),xo=cx+(m.x3-cx)*.12;
          if(u2>0){x=ru>0?lerp(xo,m.x3,out3(ru)):lerp(m.x2,xo,out3(clamp(fu/.82)));y=ru>0?m.y3:drop(fu,m.y2,m.y3,s*.4);r=lerp(R*1.35,5,u2);c=mix(INK,CU,u2);al=lerp(al,1,u2);}
          pins.push({m,x,y,e:ru});
          if(ru>0)continue;
        }
      }
      ctx.fillStyle=rgba(c,al);dot(x,y,r);ctx.fill();
    }
    for(const p of pins)if(p.e>0)pin(p.x,p.y,p.e,S);
    return{mode:'below',gap:18,pts:this.pr.map(m=>({x:m.x3,y:m.y3}))};
  }
};

/* ---------- strata ---------- */
const STRATA={key:'Each layer is one target',
  layout(f){
    const top=f.y+KEYH+12,gh=f.h-KEYH-12,narrow=f.w<700;
    const cw=narrow?f.w*.56:Math.min(f.w*.5,560),x0=narrow?f.x+4:f.x+f.w*.46-cw/2;
    const base=top+gh*.98,Hc=gh*.92,p=Hc/TOTAL,th=clamp(p*.5,.9,3),amp=Math.min(p*.9,6);
    const bandH=clamp(gh*.055,18,34);
    Object.assign(this,{top,gh,cw,x0,base,Hc,p,th,amp,bandH});
    items.forEach(m=>{m.ys=base-(m.i+.5)*p;m.ph=m.i*.035;m.o1=m.i/TOTAL;});
    const ex=items.filter(m=>m.kind>0);
    ex.forEach((m,k)=>{m.yc=base-(k+.5)*p;m.phc=k*.035;m.o2=k/EXPLORED;});
    // the four bands stack at the foot, the first named at the top
    this.pr=items.filter(m=>m.kind===2).sort((a,b)=>b.i-a.i);
    this.pr.forEach((m,k)=>{m.yb=base-(PRIORITY-k-.5)*bandH;m.o3=(PRIORITY-1-k)/PRIORITY;});
  },
  layer(y,ph,amp,lw){
    // gently folded and conformable: every layer has nearly the shape of the one below it
    const {x0,cw}=this,N=28;ctx.lineWidth=lw;ctx.beginPath();
    for(let n=0;n<=N;n++){const fx=n/N,x=x0+cw*fx,yy=y+amp*Math.sin(fx*Math.PI*1.8+ph)+amp*.35*Math.sin(fx*Math.PI*4.6+ph*1.7);n?ctx.lineTo(x,yy):ctx.moveTo(x,yy);}
    ctx.stroke();
  },
  draw(S){
    const {x0,cw,p,th,amp,base,Hc,bandH}=this,A=ramp(S.reveal,0,.2);
    // the core box: its two sides and its foot
    ctx.lineWidth=1;ctx.strokeStyle=rgba(INK,.16*A);ctx.beginPath();
    ctx.moveTo(x0-10,base-Hc-amp-6);ctx.lineTo(x0-10,base+4);ctx.lineTo(x0+cw+10,base+4);ctx.lineTo(x0+cw+10,base-Hc-amp-6);ctx.stroke();
    ctx.lineCap='round';
    for(const pass of [0,1,2])for(const m of items){
      if(m.kind!==pass)continue;
      const u0=clamp((S.reveal*1.2-m.o1)/.2);if(u0<=0)continue;
      let y=drop(u0,this.top-24,m.ys,p*2.5),al=(p<2.5?.62:.8)*clamp(u0*4),c=INK,lw=th,a=amp,ph=m.ph;
      if(m.kind===0)al*=1-.85*S.select;
      else{
        const u1=clamp((S.select-m.o2*.4)/.6);
        if(u1>0){y=drop(u1,m.ys,m.yc,p*1.6);ph=lerp(m.ph,m.phc,out3(u1));lw=th*(1+.6*u1);al=lerp(al,.95,u1);}
        if(m.kind===1)al*=1-.82*S.lift;
        else{const u2=clamp((S.lift-m.o3*.3)/.7),e=ease(u2);if(u2>0){y=lerp(m.yc,m.yb,e);lw=lerp(lw,bandH*.34,e);a=lerp(amp,Math.min(amp,1.5),e);c=mix(INK,CU,e);al=lerp(al,1,e);}}
      }
      ctx.strokeStyle=rgba(c,al);this.layer(y,ph,a,lw);
    }
    ctx.lineCap='butt';
    return{mode:'right',gap:22,pts:this.pr.map(m=>({x:x0+cw,y:m.yb}))};
  }
};

/* ---------- scale ---------- */
const SCALE={key:'Each tick is one target',
  layout(f){
    const top=f.y+KEYH+6,gh=f.h-KEYH-6;
    const rx0=f.x+f.w*.03,rw=f.w*.94,ry=top+gh*.8,sp=rw/(TOTAL-1),th=clamp(gh*.06,10,40);
    const fs=Math.min(gh*.4,f.w*.26),ny=top+gh*.5;
    Object.assign(this,{top,gh,rx0,rw,ry,sp,th,fs,ny,cx:f.x+f.w/2,fall:gh*.22});
    items.forEach(m=>{m.x=rx0+m.i*sp;m.o1=m.i/TOTAL;});
    items.filter(m=>m.kind>0).forEach((m,k)=>{m.xc=rx0+k*sp;});
    this.pr=items.filter(m=>m.kind===2);
    this.pr.forEach((m,k)=>{m.x3=rx0+rw*(k+.5)/PRIORITY;m.o3=k/PRIORITY;});
    this.closed=rx0+(EXPLORED-1)*sp;
  },
  // the counter: three drums, right-aligned figures 174 / 19 / 4, each digit rolling straight to the next (a blank
  // drum rolls away), and the figure kept centred as drums empty
  counter(S){
    const {fs,ny,cx}=this,STATES=[[1,7,4],[-1,1,9],[-1,-1,4]];
    ctx.font=`300 ${fs}px "Martian Mono", ui-monospace, monospace`;ctx.textBaseline='alphabetic';ctx.textAlign='center';
    const dw=ctx.measureText('0').width*.92,capH=fs*.74,yb=ny+capH/2;
    const q=[0,1,2].map(c=>[ramp(S.reveal,.06+c*.05,.38+c*.05),ramp(S.select,.1+c*.08,.62+c*.08),ramp(S.lift,c*.08,.52+c*.08)]);
    const vis=3-q[0][1]-q[1][2];
    const xr=cx+vis*dw/2;
    ctx.save();ctx.beginPath();ctx.rect(cx-dw*2,yb-capH-fs*.12,dw*4,capH+fs*.24);ctx.clip();
    for(let c=0;c<3;c++){
      const x=xr-(2-c+.5)*dw,[r0,r1,r2]=q[c];
      let from,to,t,dir;
      if(S.select<=0){from=-1;to=STATES[0][c];t=r0;dir=-1;}
      else if(S.lift<=0){from=STATES[0][c];to=STATES[1][c];t=r1;dir=1;}
      else{from=STATES[1][c];to=STATES[2][c];t=r2;dir=1;}
      const col=c===2?mix(INK,CU,S.lift):INK,roll=capH*1.18,e=out3(t);
      const paint=(v,dy,al)=>{if(v<0||al<=0)return;ctx.fillStyle=rgba(col,.92*al);ctx.fillText(String(v),x,yb+dy);};
      if(from===to)paint(to,0,1);
      else{paint(from,dir*e*roll,1-e);paint(to,-dir*(1-e)*roll,e);}
    }
    ctx.restore();ctx.textAlign='left';ctx.textBaseline='top';
  },
  draw(S){
    const {rx0,rw,ry,sp,th,fall}=this,A=ramp(S.reveal,0,.2);
    this.counter(S);
    // the baseline: whole while all 174 stand, then bright only as far as the ticks that remain
    const end=lerp(rx0+rw,this.closed,ramp(S.select,.45,1));
    ctx.lineWidth=1;ctx.strokeStyle=rgba(INK,.14*A);ctx.beginPath();ctx.moveTo(rx0,ry+.5);ctx.lineTo(rx0+rw,ry+.5);ctx.stroke();
    ctx.strokeStyle=rgba(INK,.5*A*(1-S.lift));ctx.beginPath();ctx.moveTo(rx0,ry+.5);ctx.lineTo(end,ry+.5);ctx.stroke();
    const pins=[];
    for(const m of items){
      const u0=clamp((S.reveal*1.2-m.o1)/.2);if(u0<=0)continue;
      const major=m.i%10===0;let h=th*(major?1.6:1)*out3(u0),x=m.x,y=ry,al=major?.8:.55,rot=0,c=INK,lw=1;
      // a tick let go falls under gravity, turning a little as it goes, and fades
      const fallen=u=>{y=ry+fall*u*u;rot=(m.b-.5)*1.4*u;al*=1-u;};
      if(m.kind===0){const u=clamp((S.select-m.a*.35)/.55);if(u>0)fallen(u);}
      else{
        const us=ramp(S.select,.45,1);x=lerp(m.x,m.xc,out3(us));h*=1+.3*S.select;al=lerp(al,.95,S.select);
        if(m.kind===1){const u=clamp((S.lift-m.a*.3)/.6);if(u>0)fallen(u);}
        else{const u2=clamp((S.lift-m.o3*.3)/.7),e=ease(u2);x=lerp(x,m.x3,e);h=lerp(h,th*1.9,e);c=mix(INK,CU,e);al=lerp(al,1,e);lw=lerp(1,1.5,e);pins.push({x,y:ry-h,e});}
      }
      if(al<=.005)continue;
      ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.strokeStyle=rgba(c,al);ctx.lineWidth=lw;
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h);ctx.stroke();ctx.restore();
    }
    for(const p of pins)if(p.e>.02)pin(p.x,p.y,p.e,S);
    return{mode:'below',gap:16,upExtra:th*1.9+12,pts:this.pr.map(m=>({x:m.x3,y:ry}))};
  }
};

/* ---------- tally ---------- */
const TALLY={key:'Each mark is one target',
  layout(f){
    const top=f.y+KEYH+8,gh=f.h-KEYH-8,G=Math.ceil(TOTAL/5);
    const cols=clamp(Math.round(Math.sqrt(G*f.w/gh/1.25)),4,10),rows=Math.ceil(G/cols);
    const cw=Math.min(f.w/cols,gh/rows*1.25),ch=cw/1.25;
    const ox=f.x+(f.w-cw*cols)/2,oy=top+(gh-ch*rows)/2;
    this.lw=clamp(cw*.026,1.1,2.4);this.L=Math.min(ch*1.05,84);
    items.forEach(m=>{
      const g=Math.floor(m.i/5),k=m.i%5,c=g%cols,r=Math.floor(g/cols);
      const gx=ox+c*cw+cw*.25,gy=oy+r*ch+ch*.2,hh=ch*.58,st=cw*.12;
      // a pencil hand: each stroke a little off true, in angle, length and place
      const jx=(m.a-.5)*cw*.03,ang=(m.b-.5)*.08,len=1+(m.c-.5)*.12;
      if(k<4){const x=gx+k*st+jx,h=hh*len,dx=Math.sin(ang)*h;m.p0=[x-dx/2,gy+(m.c-.5)*2];m.p1=[x+dx/2,gy+h];}
      else{m.p0=[gx-st*.5,gy+hh*.84+jx];m.p1=[gx+3*st+st*.5,gy+hh*.1-jx];}
      m.o1=(g+k*.16)/G;
    });
    this.pr=items.filter(m=>m.kind===2).sort((a,b)=>a.i-b.i);
    this.pr.forEach((m,k)=>{m.fx=f.x+f.w*(k+.5)/PRIORITY;m.fy=top+gh*.5;m.o3=k/PRIORITY;});
  },
  draw(S){
    ctx.lineCap='round';
    for(const pass of [0,1,2])for(const m of items){
      if(m.kind!==pass)continue;
      const u0=clamp((S.reveal*1.15-m.o1)/.15);if(u0<=0)continue;
      let a=m.p0,b=m.p1,t=out3(u0),al=.85,c=INK,lw=this.lw;
      if(m.kind===0)al*=1-.78*S.select-.15*S.lift;
      else{
        lw*=1+.35*S.select;
        if(m.kind===1)al*=1-.82*S.lift;
        else{const u2=clamp((S.lift-m.o3*.3)/.7),e=ease(u2),L=this.L;if(u2>0){a=[lerp(m.p0[0],m.fx,e),lerp(m.p0[1],m.fy-L/2,e)];b=[lerp(m.p1[0],m.fx,e),lerp(m.p1[1],m.fy+L/2,e)];c=mix(INK,CU,e);lw=lerp(lw,3.5,e);al=lerp(al,1,e);}}
      }
      ctx.strokeStyle=rgba(c,al);ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(lerp(a[0],b[0],t),lerp(a[1],b[1],t));ctx.stroke();
    }
    ctx.lineCap='butt';
    return{mode:'below',gap:this.L/2+14,pts:this.pr.map(m=>({x:m.fx,y:m.fy}))};
  }
};


/* ---------- index cards: the archive's card drawer ---------- */
// A steel drawer of 174 record cards, a guide card every ten. The 19 are drawn up and flagged on the edge in copper.
// The four come out as record cards set in the site's type: the name, the drawer's classification (the list's own
// label), then the metals and the descriptor exactly as #licences prints them. Nothing is turned, stamped or typed.
const PAPER=[242,245,248],GUIDE=[196,208,226],STEEL=[17,37,70],WALL=[11,27,54],STEELHI=[120,138,168],
  INKD=[10,22,51],INK2=[70,82,107],INK3=[104,116,137],LINEC=[0,32,96],CUD=[184,104,52];
const MONO='"Martian Mono", ui-monospace, monospace',SANS='"Inter Tight", system-ui, sans-serif';
const SITE={};
d.querySelectorAll('.site').forEach(b=>{const q=s=>{const el=b.querySelector(s);return el?el.textContent.trim():'';};const n=q('.site-n');if(n)SITE[n]={metals:q('.site-p'),desc:q('.site-m')};});
const label=k=>{const el=steps[k]&&steps[k].querySelector('.fz-l');return el?el.textContent.trim():'';};
const track=v=>{if('letterSpacing' in ctx)ctx.letterSpacing=v;};
function wrap(text,maxw,max){
  const words=text.split(' '),lines=[];let l='';
  for(const wd of words){const t=l?l+' '+wd:wd;if(ctx.measureText(t).width>maxw&&l){lines.push(l);l=wd;}else l=t;}
  if(l)lines.push(l);return lines.length<=max?lines:null;
}
// a card standing in the drawer; lean is how far its top sits right of its foot (cards lean back in a drawer)
function dcard(o){
  const w=o.w,h=o.h,L=-w/2,T=-h/2,face=mix(GROUND,o.guide>=0?GUIDE:PAPER,o.tone);
  ctx.save();ctx.translate(o.x,o.y);if(o.lean)ctx.transform(1,0,-o.lean/h,1,0,0);
  ctx.beginPath();
  if(o.guide>=0){const tx=L+w*(.05+o.guide*.32),tw=w*.22,th=h*.07;ctx.moveTo(L,T);ctx.lineTo(tx,T);ctx.lineTo(tx,T-th);ctx.lineTo(tx+tw,T-th);ctx.lineTo(tx+tw,T);ctx.lineTo(L+w,T);ctx.lineTo(L+w,T+h);ctx.lineTo(L,T+h);ctx.closePath();}
  else ctx.rect(L,T,w,h);
  ctx.fillStyle=rgba(face,o.alpha);ctx.fill();
  ctx.lineWidth=1;ctx.strokeStyle=rgba(mix(GROUND,PAPER,Math.min(1,o.tone*2+.06)),.8*o.alpha);ctx.stroke();
  // a drawn-up card shows the rules of its record
  if(o.det>0){ctx.strokeStyle=rgba(mix(face,PAPER,.22),o.det*o.alpha*.7);ctx.beginPath();for(const q of [.27,.58]){const yy=T+h*q;ctx.moveTo(L+w*.065,yy);ctx.lineTo(L+w*.935,yy);}ctx.stroke();}
  if(o.flag>0){const fw=w*.07,fh=Math.max(2,h*.028);ctx.fillStyle=rgba(CU,o.flag*o.alpha);ctx.fillRect(L+w*o.flagX-fw/2,T-fh+.5-(1-o.flag)*h*.1,fw,fh);}
  ctx.restore();
}
// a record card, out of the drawer: lit from dim to paper as it comes out, its lines set in order once it lies flat
function rcard(o){
  const w=o.w,h=o.h,L=-w/2,T=-h/2,face=mix(GROUND,PAPER,o.tone),px=w*.065;
  ctx.save();ctx.translate(o.x,o.y);if(o.lean)ctx.transform(1,0,-o.lean/h,1,0,0);
  if(o.shadow>0){ctx.shadowColor=`rgba(0,4,16,${(.4*o.shadow).toFixed(3)})`;ctx.shadowBlur=18*o.shadow;ctx.shadowOffsetY=7*o.shadow;}
  ctx.fillStyle=rgba(face,1);ctx.fillRect(L,T,w,h);
  ctx.shadowColor='transparent';ctx.shadowBlur=ctx.shadowOffsetY=0;
  if(o.tone<1){ctx.lineWidth=1;ctx.strokeStyle=rgba(mix(GROUND,PAPER,Math.min(1,o.tone*2+.06)),.8*(1-o.tone));ctx.strokeRect(L+.5,T+.5,w-1,h-1);}
  if(o.flag>0){const fw=w*.07,fh=Math.max(2,h*.028);ctx.fillStyle=rgba(CU,o.flag);ctx.fillRect(L+w*o.flagX-fw/2,T-fh+.5,fw,fh);}
  const a=o.det;
  if(a>0){
    // the record's structure: two hairline rules, and the hole for the drawer's rod
    ctx.lineWidth=1;ctx.strokeStyle=rgba(mix(face,LINEC,.16),a);ctx.beginPath();
    for(const q of [.27,.58]){const yy=Math.round(T+h*q)+.5;ctx.moveTo(L+px,yy);ctx.lineTo(L+w-px,yy);}ctx.stroke();
    ctx.fillStyle=rgba(mix(face,INK3,.2),a);ctx.beginPath();ctx.arc(0,T+h*.86,Math.max(1.5,h*.022),0,7);ctx.fill();
  }
  const r=o.rev||0;
  if(r>0){
    const at=t0=>clamp((r-t0)/.35);
    ctx.textAlign='left';ctx.textBaseline='alphabetic';
    // the name
    let fs=h*.13;ctx.font=`500 ${fs.toFixed(1)}px ${SANS}`;track(`${(-fs*.02).toFixed(2)}px`);
    ctx.fillStyle=rgba(INKD,at(0));ctx.fillText(o.name,L+px,T+h*.19);
    // the classification, with the copper mark of the priority sites
    const cfs=Math.max(7.5,h*.04);ctx.font=`500 ${cfs.toFixed(1)}px ${MONO}`;track(`${(cfs*.1).toFixed(2)}px`);
    const ca=at(.15),cw2=ctx.measureText(o.cls).width;ctx.textAlign='right';ctx.fillStyle=rgba(INK3,ca);ctx.fillText(o.cls,L+w-px,T+h*.175);
    ctx.fillStyle=rgba(CUD,ca);ctx.beginPath();ctx.arc(L+w-px-cw2-cfs*.95,T+h*.175-cfs*.36,cfs*.34,0,7);ctx.fill();
    ctx.textAlign='left';
    // the metals, on up to two lines
    let mfs=h*.058,lines=null;track('0px');
    for(let k=0;k<6&&!lines;k++){ctx.font=`400 ${mfs.toFixed(1)}px ${SANS}`;lines=wrap(o.metals,w-2*px,2);if(!lines)mfs*=.92;}
    ctx.fillStyle=rgba(INK2,at(.3));(lines||[o.metals]).forEach((l,k)=>ctx.fillText(l,L+px,T+h*(.4+k*.085)));
    // the descriptor, as the licence gives it
    let dfs=h*.046;ctx.font=`400 ${dfs.toFixed(1)}px ${MONO}`;const dw=ctx.measureText(o.desc).width;if(dw>w-2*px){dfs*=(w-2*px)/dw;ctx.font=`400 ${dfs.toFixed(1)}px ${MONO}`;}
    ctx.fillStyle=rgba(INK2,at(.45));ctx.fillText(o.desc,L+px,T+h*.7);
    track('0px');
  }
  ctx.restore();
}
const INDEX={key:'Each card is one target',
  layout(f){
    const top=f.y+KEYH+8,gh=f.h-KEYH-8,narrow=f.w<600;
    const cw=Math.min(f.w*(narrow?.46:.34),520),ch=cw*.6,sk=ch*.07,lift=ch*.42,head=lift+ch*1.1;
    // the drawer runs back and up as far as the height allows (room is kept above it for a card drawn clear)
    const by=top+gh-ch*.08,rise=clamp(by-ch-(top+head),30,gh*.55),span=clamp(f.w*.94-cw*1.08,rise*.6,rise*1.5);
    const DX=span/(TOTAL-1),DY=rise/(TOTAL-1),dl=Math.hypot(DX,DY);
    const bx=narrow?f.x+(f.w-span-cw*1.08)/2:f.x+f.w*.02;
    Object.assign(this,{f,top,gh,narrow,cw,ch,sk,lift,by,bx,dl,ux:DX/dl,uy:-DY/dl,g:cw*.035,tw:Math.max(2,cw*.012),hw:ch*.5,hp:ch*.58,
      dF:-Math.max(4,cw*.025),dP:Math.max(3,cw*.022),dB:(TOTAL-1)*dl+Math.max(8,cw*.05)});
    items.forEach(m=>{m.zf=TOTAL-1-m.i;m.o1=m.i/TOTAL;m.jx=(m.a-.5)*.6;m.jy=(m.b-.5)*.8;m.guide=m.i%10===0&&m.kind===0?(m.i/10)%3:-1;m.flagX=.14+.72*m.c;});
    items.filter(m=>m.kind>0).forEach((m,k)=>{m.o2=k/EXPLORED;});
    // the four are laid out square: two by two on wide screens, one under another (each name showing) on narrow ones
    let rw,rh,slot;
    if(narrow){rh=Math.min(gh*.5,f.w*.86*.6);rw=rh/.6;const oy=rh*.3;slot=k=>[f.x+f.w/2,top+gh-rh/2-(3-k)*oy-6];}
    else{const gap=Math.max(12,f.w*.025);rw=Math.min((f.w-gap)/2,(gh*.9-gap)/1.2,600);rh=rw*.6;const gx=f.x+(f.w-2*rw-gap)/2,gy=top+(gh-2*rh-gap)/2;slot=k=>[gx+(k%2)*(rw+gap)+rw/2,gy+(k>>1)*(rh+gap)+rh/2];}
    this.rw=rw;this.rh=rh;
    // the nearest comes out first
    this.pr=items.filter(m=>m.kind===2).sort((a,b)=>b.i-a.i);
    const cls=label(2).toUpperCase();
    this.pr.forEach((m,k)=>{const s=slot(k),nm=siteEls[k]?siteEls[k].textContent.trim():'',si=SITE[nm]||{};Object.assign(m,{o3:k/PRIORITY,k,sx:s[0],sy:s[1],name:nm,metals:si.metals||'',desc:si.desc||'',cls});});
    this.lab=label(0).toUpperCase();
  },
  draw(S){
    const {cw,ch,sk,lift,by,bx,dl,ux,uy,g,tw,hw,hp,dF,dP,dB,f}=this;
    // the drawer slides out as the cards are filed into it
    const open=out3(ramp(S.reveal,0,.4)),dOff=(1-open)*cw*.35,A=clamp(S.reveal/.06);
    const P=(x,y,dd)=>[bx+x+(dd+dOff)*ux,by-y+(dd+dOff)*uy];
    const quad=q=>{ctx.beginPath();ctx.moveTo(q[0][0],q[0][1]);for(let k=1;k<q.length;k++)ctx.lineTo(q[k][0],q[k][1]);ctx.closePath();};
    const edge=rgba(mix(STEEL,STEELHI,.35),A);
    ctx.lineWidth=1;
    quad([P(-g,0,dB),P(cw+g,0,dB),P(cw+g,hw,dB),P(-g,hw,dB)]);ctx.fillStyle=rgba(WALL,A);ctx.fill();ctx.strokeStyle=edge;ctx.stroke();
    const out=[];
    // the cards, back to front, so each covers the foot of the one behind
    for(let n=0;n<TOTAL;n++){
      const m=items[n],u0=clamp((S.reveal*1.1-m.o1)/.1);if(u0<=0)continue;
      const [x0,y0]=P(0,0,m.zf*dl),cx=x0+m.jx+cw/2+sk/2;
      let yb=y0+m.jy-ch*.7*(1-out3(u0)),tone=.16*(1-.4*m.zf/TOTAL),det=m.zf===0?.5:0,flag=0;
      if(m.kind===0)tone*=1-.3*S.select;
      else{
        const e1=out3(clamp((S.select-m.o2*.3)/.7));yb-=lift*e1;tone*=1+.45*e1;det=Math.max(det,e1);flag=e1;
        if(m.kind===2){
          const u2=clamp((S.lift-m.o3*.3)/.7);
          // drawn clear of the drawer first, then brought out
          yb-=ch*1.1*ease(clamp(u2/.35));
          if(u2>.35){out.push({m,b:ease(clamp((u2-.35)/.65)),x:cx,y:yb-ch/2,tone});continue;}
        }
      }
      dcard({x:cx,y:yb-ch/2,w:cw,h:ch,lean:sk,tone,alpha:clamp(u0*6),det,guide:m.guide,flag,flagX:m.flagX});
    }
    // the drawer's right side and its front, plain steel: a label slot with the drawer's name, a bar pull, the rod's nut
    const xr=cw+g+tw,xl=-g-tw,df=dF-dP;
    quad([P(xr,0,df),P(xr,0,dB),P(xr,hw,dB),P(xr,hw,df)]);ctx.fillStyle=rgba(WALL,A);ctx.fill();
    quad([P(cw+g,hw,df),P(cw+g,hw,dB),P(xr,hw,dB),P(xr,hw,df)]);ctx.fillStyle=rgba(mix(WALL,STEELHI,.3),A);ctx.fill();
    quad([P(xl,hp,df),P(xr,hp,df),P(xr,hp,dF),P(xl,hp,dF)]);ctx.fillStyle=rgba(mix(STEEL,STEELHI,.3),A);ctx.fill();
    quad([P(xl,-ch*.05,df),P(xr,-ch*.05,df),P(xr,hp,df),P(xl,hp,df)]);ctx.fillStyle=rgba(STEEL,A);ctx.fill();ctx.strokeStyle=edge;ctx.stroke();
    const [fx,fy]=P(cw/2,0,df),lw=cw*.44,lh=hp*.2,ly=fy-hp*.64,hi=rgba(mix(STEEL,STEELHI,.75),A);
    ctx.strokeStyle=hi;ctx.lineWidth=1;ctx.strokeRect(Math.round(fx-lw/2)+.5,Math.round(ly-lh/2)+.5,Math.round(lw),Math.round(lh));
    let lfs=lh*.42;ctx.font=`500 ${lfs.toFixed(1)}px ${MONO}`;track(`${(lfs*.12).toFixed(2)}px`);
    const lmw=ctx.measureText(this.lab).width;if(lmw>lw*.86){lfs*=lw*.86/lmw;ctx.font=`500 ${lfs.toFixed(1)}px ${MONO}`;track(`${(lfs*.12).toFixed(2)}px`);}
    if(lfs>=6.5){ctx.fillStyle=rgba(KEYC,.9*A);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(this.lab,fx,ly+.5);}
    track('0px');
    const py=fy-hp*.34,pw=cw*.24;
    ctx.strokeStyle=hi;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(fx-pw/2,py);ctx.lineTo(fx+pw/2,py);ctx.stroke();
    ctx.lineWidth=1;ctx.beginPath();for(const sx of [-1,1]){ctx.moveTo(fx+sx*pw*.42,py);ctx.lineTo(fx+sx*pw*.42,py+hp*.06);}ctx.stroke();
    ctx.beginPath();ctx.arc(fx,fy-hp*.12,Math.max(1.8,cw*.011),0,7);ctx.stroke();
    // once the four are out the drawer goes back into the dark
    const vl=.68*ease(S.lift);if(vl>0){ctx.fillStyle=rgba(GROUND,vl);ctx.fillRect(f.x-4,f.y+KEYH+2,f.w+8,f.h-KEYH);}
    // the four, out of the drawer and into the light, read in order
    const Tq=ramp(S.pulse,0,.85)*2.5;
    out.sort((a,b)=>a.m.k-b.m.k);
    for(const o of out){
      const {m,b}=o;
      rcard({x:lerp(o.x,m.sx,b),y:lerp(o.y,m.sy,b)-Math.sin(Math.PI*b)*ch*.18,w:lerp(cw,this.rw,b),h:lerp(ch,this.rh,b),lean:lerp(sk,0,b),
        tone:lerp(o.tone,1,b),shadow:b,det:b,flag:1-b,flagX:m.flagX,rev:clamp(Tq-.5*m.k),name:m.name,cls:m.cls,metals:m.metals,desc:m.desc});
    }
    ctx.textAlign='left';ctx.textBaseline='top';
    return{mode:'hide',pts:[]};
  }
};

/* ---------- needles: a magnetometer's ---------- */
const NEEDLES={key:'Each needle is one target',
  layout(f){
    const top=f.y+KEYH,gw=f.w,gh=f.h-KEYH;
    const cols=clamp(Math.round(Math.sqrt(TOTAL*gw/gh)),8,29),rows=Math.ceil(TOTAL/cols);
    const sp=Math.min(gw/cols,gh/rows),ox=f.x+(gw-sp*(cols-1))/2,oy=top+(gh-sp*(rows-1))/2;
    Object.assign(this,{f,sp,L:clamp(sp*.64,7,34),oy,rows});
    items.forEach(m=>{const c=m.i%cols,r=Math.floor(m.i/cols);m.gx=ox+c*sp;m.gy=oy+r*sp;m.t0=(m.a-.5)*Math.PI*2;const u=(m.gx-f.x)/f.w,v=(m.gy-top)/gh;m.north=-Math.PI/2+.55*Math.sin(u*4.1+v*2.3)+.3*Math.sin(v*5.2-u*1.7)+(m.b-.5)*.06;});
    this.pr=items.filter(m=>m.kind===2).sort((a,b)=>a.gx-b.gx||a.gy-b.gy);
    this.pr.forEach((m,k)=>{m.fx=f.x+f.w/PRIORITY*(k+.5);m.fy=oy+sp*(rows-1)/2;m.o3=k/PRIORITY;});
  },
  draw(S){
    const {f,L}=this,lx=lerp(f.x-40,f.x+f.w+40,S.reveal),la=ramp(S.reveal,0,.05)*(1-ramp(S.reveal,.9,1));
    // the survey line: a copper hairline that charges each needle as it passes
    if(la>0){ctx.lineWidth=1;ctx.strokeStyle=rgba(CU,.85*la);ctx.beginPath();ctx.moveTo(lx,f.y+KEYH-6);ctx.lineTo(lx,f.y+f.h);ctx.stroke();}
    const pins=[];
    for(const pass of [0,1,2])for(const m of items){
      if(m.kind!==pass)continue;
      // after the line passes, a damped swing onto the field's bearing (an underdamped needle)
      const tau=(lx-m.gx)/(f.w*.2),d=Math.atan2(Math.sin(m.t0-m.north),Math.cos(m.t0-m.north));
      let th=tau<=0?m.t0:m.north+d*Math.exp(-3.4*tau)*Math.cos(9.5*tau),len=L,al=tau<=0?.22:lerp(.22,.85,clamp(tau*3)),lw=1.2,c=INK,x=m.gx,y=m.gy;
      if(m.kind===0)al*=1-.72*S.select-.1*S.lift;
      else{
        len*=1+.25*S.select;lw+=.5*S.select;al=lerp(al,1,S.select);
        if(m.kind===1)al*=1-.6*S.lift;
        else{const u2=clamp((S.lift-m.o3*.3)/.7),e=ease(u2);if(u2>0){x=lerp(m.gx,m.fx,e);y=lerp(m.gy,m.fy,e);len=lerp(len,0,e);c=mix(INK,CU,e);pins.push({x,y,e});}}
      }
      if(len<.5)continue;
      // north end bright, south end faint, as a compass needle is painted
      const cx=Math.cos(th)*len/2,cy=Math.sin(th)*len/2;
      ctx.lineCap='round';ctx.lineWidth=lw;
      ctx.strokeStyle=rgba(c,al);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+cx,y+cy);ctx.stroke();
      ctx.strokeStyle=rgba(c,al*.38);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-cx,y-cy);ctx.stroke();
    }
    ctx.lineCap='butt';
    for(const p of pins)if(p.e>.02)pin(p.x,p.y,p.e,S);
    return{mode:'below',gap:18,pts:this.pr.map(m=>({x:m.fx,y:m.fy}))};
  }
};

/* ---------- dial: a survey instrument's graduated bezel ---------- */
const angTo=(a,b)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a));
const DIAL={key:'Each graduation is one target',
  layout(f){
    const top=f.y+KEYH+6,gh=f.h-KEYH-6,cx=f.x+f.w/2,cy=top+gh/2;
    const R0=Math.min(f.w*.42,gh*.46),R1=R0*.64,R2=R0*.3,tl=clamp(R0*.07,8,26);
    Object.assign(this,{cx,cy,R0,R1,R2,tl});
    items.forEach(m=>{m.ph=m.i/TOTAL*Math.PI*2-Math.PI/2;m.o1=m.i/TOTAL;});
    const ex=items.filter(m=>m.kind>0);
    ex.forEach((m,k)=>{m.ph1=angTo(m.ph,k/EXPLORED*Math.PI*2-Math.PI/2+.08);m.o2=k/EXPLORED;});
    // the four take the cardinal points, the first at the top, then clockwise
    this.pr=items.filter(m=>m.kind===2).sort((a,b)=>a.i-b.i);
    const CARD=[-Math.PI/2,0,Math.PI/2,Math.PI],AL=['above','right','below','left'];
    this.pr.forEach((m,k)=>{m.ph2=CARD[k];m.al=AL[k];m.o3=k/PRIORITY;});
  },
  draw(S){
    const {cx,cy,R0,R1,R2,tl}=this,A=ramp(S.reveal,0,.2),rot=.45*S.reveal+.3*S.select; // the bezel turns as it is set
    ctx.lineWidth=1;ctx.strokeStyle=rgba(INK,.12*A);
    for(const r of [R0,R1,R2]){ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();}
    // the reticle
    ctx.strokeStyle=rgba(INK,.4*A);ctx.beginPath();ctx.moveTo(cx-R2*.45,cy);ctx.lineTo(cx+R2*.45,cy);ctx.moveTo(cx,cy-R2*.45);ctx.lineTo(cx,cy+R2*.45);ctx.stroke();
    const pins=[];
    for(const pass of [0,1,2])for(const m of items){
      if(m.kind!==pass)continue;
      const u0=clamp((S.reveal*1.2-m.o1)/.2);if(u0<=0)continue;
      const major=m.i%10===0;let r=R0,ph=m.ph+rot,len=tl*(major?1.6:1)*out3(u0),al=major?.85:.6,lw=1,c=INK;
      if(m.kind===0)al*=1-.75*S.select-.1*S.lift;
      else{
        const u1=clamp((S.select-m.o2*.3)/.7),e1=out3(u1);
        r=lerp(R0,R1,e1);ph=lerp(m.ph+rot,m.ph1+rot,e1);len*=1+.2*u1;al=lerp(al,1,u1);lw=1+.4*u1;
        if(m.kind===1)al*=1-.6*S.lift;
        else{const u2=clamp((S.lift-m.o3*.3)/.7),e=ease(u2);if(u2>0){ph=lerp(ph,angTo(ph,m.ph2),e);len=lerp(len,0,e);c=mix(INK,CU,e);pins.push({x:cx+Math.cos(ph)*r,y:cy+Math.sin(ph)*r,e});}}
      }
      if(len<.5)continue;
      const ux=Math.cos(ph),uy=Math.sin(ph);
      ctx.lineWidth=lw;ctx.strokeStyle=rgba(c,al);ctx.beginPath();ctx.moveTo(cx+ux*r,cy+uy*r);ctx.lineTo(cx+ux*(r-len),cy+uy*(r-len));ctx.stroke();
    }
    for(const p of pins)if(p.e>.02)pin(p.x,p.y,p.e,S);
    return{mode:'below',gap:18,pts:this.pr.map(m=>({x:cx+Math.cos(m.ph2)*R1,y:cy+Math.sin(m.ph2)*R1,align:m.al}))};
  }
};

/* ---------- flight plan: an airborne survey, flown line by line ---------- */
const FLIGHT={key:'Each mark is one target',
  layout(f){
    const top=f.y+KEYH+10,gh=f.h-KEYH-20,n=clamp(Math.round(gh/Math.max(34,f.w/18)),7,14),ls=gh/(n-1+.0001);
    const turn=Math.min(ls/2,f.w*.04),xa=f.x+turn,xb=f.x+f.w-turn,Lx=xb-xa,seg=Lx+Math.PI*ls/2;
    Object.assign(this,{top,n,ls,xa,xb,Lx,seg,total:n*Lx+(n-1)*Math.PI*ls/2});
    const per=[...Array(n)].map(()=>[]);items.forEach(m=>{per[Math.min(n-1,Math.floor(m.i*n/TOTAL))].push(m);});
    per.forEach((ms,k)=>ms.forEach((m,j)=>{const x=xa+(j+.5+(m.a-.5)*.55)/ms.length*Lx;m.gx=x;m.gy=top+k*ls;m.s=k*seg+(k%2?xb-x:x-xa);}));
    this.pr=items.filter(m=>m.kind===2).sort((a,b)=>a.gx-b.gx);
    this.pr.forEach((m,k)=>{m.fx=f.x+f.w/PRIORITY*(k+.5);m.fy=top+gh/2;m.o3=k/PRIORITY;});
  },
  at(s){
    // where the aircraft is after s along the plan: a straight line, then a half turn onto the next
    const {seg,Lx,xa,xb,ls,top,n}=this;let k=Math.min(n-1,Math.floor(s/seg)),r=s-k*seg;
    if(r<=Lx||k===n-1){r=Math.min(r,Lx);return{x:k%2?xb-r:xa+r,y:top+k*ls,a:k%2?Math.PI:0};}
    const t=(r-Lx)/(Math.PI*ls/2),cx=k%2?xa:xb,cy=top+k*ls+ls/2,ang=k%2?-Math.PI/2-t*Math.PI:-Math.PI/2+t*Math.PI;
    return{x:cx+Math.cos(ang)*(k%2?-1:1)*ls/2*(k%2?-1:1),y:cy+Math.sin(ang)*ls/2,a:ang+Math.PI/2};
  },
  draw(S){
    const {n,ls,xa,xb,top,total}=this,A=ramp(S.reveal,0,.1)*(1-.75*S.select),sNow=S.reveal*total*1.02;
    // the plan: lines not yet flown dashed, flown lines solid
    ctx.lineWidth=1;
    for(let k=0;k<n;k++){const y=top+k*ls+.5,done=sNow>=(k+1)*this.seg-Math.PI*ls/2;ctx.setLineDash(done?[]:[2,5]);ctx.strokeStyle=rgba(INK,(done?.2:.1)*A);ctx.beginPath();ctx.moveTo(xa,y);ctx.lineTo(xb,y);ctx.stroke();}
    ctx.setLineDash([]);
    const pins=[];
    for(const pass of [0,1,2])for(const m of items){
      if(m.kind!==pass)continue;
      const u0=clamp((sNow-m.s)/(ls*1.4));if(u0<=0)continue;
      let x=m.gx,y=m.gy,h=9*out3(u0),al=.85,c=INK,ring=0;
      if(m.kind===0)al*=1-.72*S.select-.1*S.lift;
      else{
        ring=S.select*(1-S.lift);
        if(m.kind===1)al*=1-.55*S.lift;
        else{const u2=clamp((S.lift-m.o3*.3)/.7),e=ease(u2);if(u2>0){x=lerp(m.gx,m.fx,e);y=lerp(m.gy,m.fy,e);h=lerp(h,0,e);c=mix(INK,CU,e);pins.push({x,y,e});}}
      }
      ctx.lineWidth=1.4;ctx.strokeStyle=rgba(c,al);ctx.beginPath();ctx.moveTo(x,y-h/2);ctx.lineTo(x,y+h/2);ctx.stroke();
      if(ring>.01){ctx.lineWidth=1.2;ctx.strokeStyle=rgba(INK,.7*ring);dot(x,y,7);ctx.stroke();}
    }
    // the aircraft, with a short copper wake
    const fa=ramp(S.reveal,0,.04)*(1-ramp(S.reveal,.96,1));
    if(fa>0){
      ctx.lineWidth=1.5;ctx.strokeStyle=rgba(CU,.5*fa);ctx.beginPath();
      for(let q=0;q<=16;q++){const p=this.at(Math.max(0,sNow-(16-q)*ls*.12));q?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);}ctx.stroke();
      const p=this.at(Math.min(sNow,total));ctx.fillStyle=rgba(CU,fa);dot(p.x,p.y,3.5);ctx.fill();ctx.strokeStyle=rgba(CU,.45*fa);ctx.lineWidth=1;dot(p.x,p.y,8);ctx.stroke();
    }
    for(const p of pins)if(p.e>.02)pin(p.x,p.y,p.e,S);
    return{mode:'below',gap:18,pts:this.pr.map(m=>({x:m.fx,y:m.fy}))};
  }
};

/* ---------- split-flap: a mechanical board ---------- */
const TILE=[12,28,58];
const FLAP={key:'',
  layout(f){
    const top=f.y+6,gh=f.h-12;
    const fw=Math.min(f.w*.2,gh*.2),fh=fw*1.42,gap=fw*.08,fx=f.x+f.w/2-(3*fw+2*gap)/2,fy=top+gh*.04;
    const NAMES=siteEls.map(el=>el.textContent.trim().toUpperCase()),cols=Math.max(...NAMES.map(s=>s.length));
    const sw=Math.min((f.w*.86-(cols-1)*3)/cols,fw*.42),sh=sw*1.36,sg=Math.max(2,sw*.09),rg=sh*.22;
    const bw=cols*sw+(cols-1)*sg,bx=f.x+f.w/2-bw/2,by=fy+fh+Math.max(30,gh*.08);
    Object.assign(this,{fw,fh,gap,fx,fy,sw,sh,sg,rg,bx,by,NAMES,cols});
  },
  tile(x,y,w,h,a,b,t,col,font){
    // a flap from character a to b: the top half falls about the hinge under gravity, then the new bottom half lands
    const r=Math.min(6,w*.1),mid=y+h/2;
    ctx.fillStyle=rgba(TILE,1);ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,w,h,r):ctx.rect(x,y,w,h);ctx.fill();
    ctx.font=font;ctx.textAlign='center';ctx.textBaseline='middle';
    const half=(ch,top,s)=>{if(!ch||ch===' ')return;ctx.save();ctx.beginPath();ctx.rect(x,top?y:mid,w,h/2);ctx.clip();ctx.translate(0,mid);ctx.scale(1,s);ctx.translate(0,-mid);ctx.fillStyle=rgba(col,.95);ctx.fillText(ch,x+w/2,mid+h*.035);ctx.restore();};
    const k=t*t; // gravity
    if(t<=0){half(a,1,1);half(a,0,1);}
    else if(t>=1){half(b,1,1);half(b,0,1);}
    else if(k<.5){half(b,1,1);half(a,0,1);const s=Math.cos(Math.PI*k);ctx.save();ctx.beginPath();ctx.rect(x,y,w,h/2);ctx.clip();ctx.translate(0,mid);ctx.scale(1,s);ctx.translate(0,-mid);ctx.fillStyle=rgba(mix(TILE,[0,0,0],.25*(1-s)),1);ctx.fillRect(x,y,w,h/2);ctx.restore();half(a,1,s);}
    else{half(b,1,1);half(a,0,1);const s=-Math.cos(Math.PI*k);ctx.save();ctx.beginPath();ctx.rect(x,mid,w,h/2);ctx.clip();ctx.translate(0,mid);ctx.scale(1,s);ctx.translate(0,-mid);ctx.fillStyle=rgba(mix(TILE,[255,255,255],.04*(1-s)),1);ctx.fillRect(x,mid,w,h/2);ctx.restore();half(b,0,s);}
    // the split and the hinge's shadow
    ctx.fillStyle='rgba(0,6,18,.9)';ctx.fillRect(x,mid-.5,w,1);
  },
  draw(S){
    const {fw,fh,gap,fx,fy,sw,sh,sg,rg,bx,by,NAMES,cols}=this,STATES=['174',' 19','  4'];
    const big=`500 ${Math.round(fh*.62)}px "Martian Mono", ui-monospace, monospace`,small=`500 ${Math.round(sh*.58)}px "Martian Mono", ui-monospace, monospace`;
    for(let c=0;c<3;c++){
      const q=[ramp(S.reveal,.1+c*.08,.42+c*.08),ramp(S.select,.1+c*.1,.55+c*.1),ramp(S.lift,c*.1,.45+c*.1)];
      let a,b,t;
      if(S.select<=0){a=' ';b=STATES[0][c];t=q[0];}else if(S.lift<=0){a=STATES[0][c];b=STATES[1][c];t=q[1];}else{a=STATES[1][c];b=STATES[2][c];t=q[2];}
      this.tile(fx+c*(fw+gap),fy,fw,fh,a,b,a===b?1:t,c===2?mix(INK,CU,S.lift):INK,big);
    }
    // the four names, letter by letter, once the four are chosen; the board's blank flaps wait from the start
    const A=ramp(S.reveal,.2,.5)*(.32+.68*ramp(S.lift,0,.5)),nT=clamp(S.pulse/.9);
    ctx.globalAlpha=A;
    NAMES.forEach((name,r)=>{for(let j=0;j<cols;j++){
      const ch=name[j]||' ',t=clamp((nT*1.4-(r*cols+j)/(NAMES.length*cols))/.4);
      this.tile(bx+j*(sw+sg),by+r*(sh+rg),sw,sh,' ',ch,ch===' '?1:t,INK,small);
    }});
    ctx.globalAlpha=1;ctx.textAlign='left';ctx.textBaseline='top';
    return{mode:'hide',pts:[]};
  }
};

/* ---------- numeral: the figure set in its own targets ---------- */
// "174" in 174 dots on a dot-matrix grid (19 rows, a stroke two cells wide), "19" in 19 larger dots at the same height,
// and the four at the corners of a copper hairline "4", drawn up its stem, down the diagonal and along the bar.
const NUM174=(()=>{
  const H=19,g1=[],g7=[],g4=[];
  for(let r=0;r<H;r++){
    const a=[3,4];if(r===1)a.push(2);if(r===2)a.push(1,2);if(r===3)a.push(1);g1.push(a);
    const b=[];if(r<2)for(let c=0;c<11;c++)b.push(c);else{const s=Math.round(9-6*(r-2)/16);b.push(s,s+1);}g7.push(b);
    const e=new Set([7,8]);if(r>=1&&r<=11){const k=Math.round(7-7*r/11);e.add(k);e.add(k+1);}if(r===12||r===13)for(let c=0;c<11;c++)e.add(c);g4.push([...e]);
  }
  const cells=[];[[g1,0],[g7,8],[g4,22]].forEach(([g,x0])=>g.forEach((cs,r)=>cs.forEach(c=>cells.push([x0+c,r]))));
  return{cells,w:33,h:H}; // 42 + 56 + 76 = 174 cells
})();
const NUM19=(()=>{
  const g=['.#..##.','##.#..#','.#.#..#','.#..###','.#....#','.#..##.'],cells=[];
  g.forEach((row,r)=>[...row].forEach((ch,c)=>{if(ch==='#')cells.push([c,r]);}));
  return{cells,w:7,h:6}; // 7 + 12 = 19 cells
})();
const NUMERAL={key:'Each dot is one target',
  layout(f){
    const top=f.y+KEYH+8,gh=f.h-KEYH-8,cx=f.x+f.w/2,cy=top+gh/2;
    const s1=Math.min(f.w*.9/(NUM174.w-1),gh*.78/(NUM174.h-1)),R1=clamp(s1*.3,1.6,7),h1=s1*(NUM174.h-1);
    const s2=Math.min(f.w*.7/(NUM19.w-1),h1/(NUM19.h-1)),R2=clamp(s2*.16,3,11);
    const at=(G,s,c)=>[cx+(c[0]-(G.w-1)/2)*s,cy+(c[1]-(G.h-1)/2)*s];
    // the cells left to right, so the targets fill the figure from the left and the explored are spread through it
    const c1=[...NUM174.cells].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    items.forEach((m,k)=>{[m.x1,m.y1]=at(NUM174,s1,c1[k]);m.x0=f.x+m.a*f.w;m.y0=top+m.b*gh;m.o1=.8*c1[k][0]/(NUM174.w-1)+.15*m.c;});
    const ex=items.filter(m=>m.kind>0).sort((a,b)=>a.x1-b.x1||a.y1-b.y1),c2=[...NUM19.cells].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    ex.forEach((m,k)=>{[m.x2,m.y2]=at(NUM19,s2,c2[k]);m.o2=k/EXPLORED;});
    // the 4: as tall as the figure where the names above and below it have room, as wide as the side names allow
    const side=Math.max(siteEls[1]?siteEls[1]._w||90:90,siteEls[2]?siteEls[2]._w||90:90);
    const h4=Math.min(h1,gh-2*46),w4=Math.max(40,Math.min(h4*.62,f.w-2*(side+26))),bx=cx-w4/2,by=cy-h4/2;
    const A={x:bx+.68*w4,y:by,align:'above'},B={x:bx,y:by+.66*h4,align:'left'},C={x:bx+w4,y:by+.66*h4,align:'right'},D={x:bx+.68*w4,y:by+h4,align:'below'};
    this.v=[A,B,C,D];this.path=[D,A,B,C];
    this.pr=items.filter(m=>m.kind===2).sort((a,b)=>a.i-b.i);
    this.pr.forEach((m,k)=>{m.x3=this.v[k].x;m.y3=this.v[k].y;m.o3=k/PRIORITY;});
    Object.assign(this,{R1,R2,s1});
  },
  draw(S){
    const {R1,R2,s1}=this,pins=[];
    // the copper 4, drawn once the four have reached its corners
    const L=clamp((S.lift-.62)/.38);
    if(L>0){
      const P=this.path,seg=[];let tot=0;
      for(let k=1;k<P.length;k++){const l=Math.hypot(P[k].x-P[k-1].x,P[k].y-P[k-1].y);seg.push(l);tot+=l;}
      let left=tot*ease(L);ctx.lineWidth=1.25;ctx.strokeStyle=rgba(CU,.85);ctx.beginPath();ctx.moveTo(P[0].x,P[0].y);
      for(let k=1;k<P.length&&left>0;k++){const t=Math.min(1,left/seg[k-1]);ctx.lineTo(lerp(P[k-1].x,P[k].x,t),lerp(P[k-1].y,P[k].y,t));left-=seg[k-1];}
      ctx.stroke();
    }
    for(const pass of [0,1,2])for(const m of items){
      if(m.kind!==pass)continue;
      // gathered from a faint scatter into the figure, left to right
      const u0=clamp((S.reveal*1.25-m.o1)/.25),e0=out3(u0);
      let x=lerp(m.x0,m.x1,e0),y=lerp(m.y0,m.y1,e0),r=lerp(R1*.8,R1,u0),al=lerp(.14,.9,u0),c=INK;
      if(m.kind===0){al*=1-.94*S.select-.06*S.lift;r*=1-.3*S.select;y+=s1*1.2*S.select;}
      else{
        const u1=clamp((S.select-m.o2*.3)/.7),e1=ease(u1);
        if(u1>0){x=lerp(m.x1,m.x2,e1);y=lerp(m.y1,m.y2,e1);r=lerp(R1,R2,e1);al=lerp(al,1,u1);}
        if(m.kind===1){al*=1-.94*S.lift;r*=1-.3*S.lift;}
        else{
          const u2=clamp((S.lift-m.o3*.2)/.55),e2=ease(u2);
          if(u2>0){x=lerp(m.x2,m.x3,e2);y=lerp(m.y2,m.y3,e2);r=lerp(R2,5,e2);c=mix(INK,CU,e2);}
          pins.push({x,y,e:clamp((S.lift-.6)/.35)});
        }
      }
      if(al<.005)continue;
      ctx.fillStyle=rgba(c,al);dot(x,y,r);ctx.fill();
    }
    for(const p of pins)if(p.e>0)pin(p.x,p.y,p.e,S);
    return{mode:'below',gap:18,pts:this.v};
  }
};

/* ---------- polars: a thin section under crossed polars ---------- */
// 174 grains in a microscope's field. The stage turns as the page scrolls and each grain darkens four times a turn
// (extinction, as under crossed polars); 155 go dark and stay dark, the 19 stay lit, the four turn copper and are named.
// The grains are a Voronoi mosaic of a nudged sunflower spiral, cut once; they are not drawn from any real section.
const POLARS={key:'Each grain is one target',ROT:[.7,.55],
  cut(){
    if(this.cells)return;
    const N=TOTAL,GA=Math.PI*(3-Math.sqrt(5)),sp=Math.sqrt(Math.PI/N),j=gen(77),seeds=[];
    for(let i=0;i<N;i++){const r=Math.sqrt((i+.5)/N)*.97,t=i*GA;seeds.push([r*Math.cos(t)+(j()-.5)*sp*.45,r*Math.sin(t)+(j()-.5)*sp*.45]);}
    const disc=[...Array(72)].map((_,k)=>[1.02*Math.cos(k/72*Math.PI*2),1.02*Math.sin(k/72*Math.PI*2)]);
    // keep the part of a polygon where p·n <= c
    const clip=(poly,nx,ny,c)=>{const out=[];for(let k=0;k<poly.length;k++){const p=poly[k],q=poly[(k+1)%poly.length],dp=p[0]*nx+p[1]*ny-c,dq=q[0]*nx+q[1]*ny-c;if(dp<=0)out.push(p);if((dp<0)!==(dq<0)){const t=dp/(dp-dq);out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]);}}return out;};
    this.cells=seeds.map((s,i)=>{
      const near=seeds.map((o,k)=>({o,k,d:Math.hypot(o[0]-s[0],o[1]-s[1])})).filter(n=>n.k!==i).sort((a,b)=>a.d-b.d);
      let poly=disc,reach=3;
      for(const {o,d} of near){
        if(d/2>reach)break; // no farther seed can cut what is left
        poly=clip(poly,o[0]-s[0],o[1]-s[1],(o[0]*o[0]+o[1]*o[1]-s[0]*s[0]-s[1]*s[1])/2);
        reach=Math.max(...poly.map(p=>Math.hypot(p[0]-s[0],p[1]-s[1])));
      }
      let A=0,X=0,Y=0;
      for(let k=0;k<poly.length;k++){const p=poly[k],q=poly[(k+1)%poly.length],w=p[0]*q[1]-q[0]*p[1];A+=w;X+=(p[0]+q[0])*w;Y+=(p[1]+q[1])*w;}
      const cx=A?X/(3*A):s[0],cy=A?Y/(3*A):s[1];
      // each grain's extinction angle, how bright it can get, and its grey (cool to straw)
      return{poly,cx,cy,r:Math.hypot(cx,cy),phi:j()*Math.PI,bi:.45+.55*j(),w:j()};
    });
  },
  layout(f){
    this.cut();
    const top=f.y+KEYH+6,gh=f.h-KEYH-6,R=Math.min(f.w*.47,gh*.47);
    Object.assign(this,{cx:f.x+f.w/2,cy:top+gh/2,R,gap:Math.max(18,R/Math.sqrt(TOTAL)+12)});
    // the four sit two by two once the stage has stopped; find the grains under those places, then spread the 15
    const rf=this.ROT[0]+this.ROT[1],cs=Math.cos(-rf),sn=Math.sin(-rf),free=new Set(this.cells.map((_,k)=>k));
    const take=k=>{free.delete(k);return k;};
    const nearest=(x,y)=>{let b=-1,bd=1e9;for(const k of free){const g=this.cells[k],dd=Math.hypot(g.cx-x,g.cy-y);if(dd<bd){bd=dd;b=k;}}return b;};
    this.pr=items.filter(m=>m.kind===2).sort((a,b)=>a.i-b.i);
    [[-.42,-.36],[.42,-.36],[-.42,.36],[.42,.36]].forEach(([x,y],k)=>{this.pr[k].g=take(nearest(x*cs-y*sn,x*sn+y*cs));this.pr[k].o3=k/PRIORITY;});
    const chosen=this.pr.map(m=>m.g);
    items.filter(m=>m.kind===1).forEach(m=>{
      let b=-1,bd=-1;
      for(const k of free){const g=this.cells[k];if(g.r>.84)continue;const dd=Math.min(...chosen.map(c=>Math.hypot(this.cells[c].cx-g.cx,this.cells[c].cy-g.cy)));if(dd>bd){bd=dd;b=k;}}
      m.g=take(b);chosen.push(b);
    });
    const rest=[...free];items.filter(m=>m.kind===0).forEach((m,k)=>{m.g=rest[k];});
  },
  draw(S){
    const {cx,cy,R}=this,rot=this.ROT[0]*S.reveal+this.ROT[1]*S.select,cs=Math.cos(rot),sn=Math.sin(rot);
    const tx=p=>cx+R*(p[0]*cs-p[1]*sn),ty=p=>cy+R*(p[0]*sn+p[1]*cs);
    const COOL=[150,170,196],WARM=[222,206,170],A=ramp(S.reveal,0,.2),pins=[];
    ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.clip();
    ctx.fillStyle=rgba(GROUND,1);ctx.fill();
    for(const m of items){
      const g=this.cells[m.g];
      // the lamp comes up from the middle of the field outwards
      const lamp=clamp((S.reveal*1.3-g.r)/.3),ext=Math.pow(Math.sin(2*(rot+g.phi)),2);
      let b=lerp(.07,g.bi*(.16+.84*ext),lamp),tint=mix(COOL,WARM,g.w*g.w);
      if(m.kind===0)b*=(1-.85*S.select)*(1-.3*S.lift);
      else{
        b=lerp(b,.92,S.select);tint=mix(tint,INK,S.select);
        if(m.kind===1)b*=1-.62*S.lift;
        else{const e=ease(clamp((S.lift-m.o3*.3)/.7));tint=mix(tint,CU,e);b=lerp(b,.5,e);if(e>0)pins.push({x:tx([g.cx,g.cy]),y:ty([g.cx,g.cy]),e});}
      }
      ctx.fillStyle=rgba(mix(GROUND,tint,b),1);ctx.beginPath();
      g.poly.forEach((p,k)=>k?ctx.lineTo(tx(p),ty(p)):ctx.moveTo(tx(p),ty(p)));ctx.closePath();ctx.fill();
    }
    // the grain boundaries, all in one stroke
    ctx.lineWidth=1.25;ctx.strokeStyle=rgba(GROUND,1);ctx.beginPath();
    for(const g of this.cells)g.poly.forEach((p,k)=>k?ctx.lineTo(tx(p),ty(p)):ctx.moveTo(tx(p),ty(p)));
    ctx.stroke();ctx.restore();
    // the eyepiece: its rim and cross hairs, which do not turn with the stage
    ctx.lineWidth=1;ctx.strokeStyle=rgba(INK,.16+.24*A);ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();
    ctx.strokeStyle=rgba(INK,.08+.12*A);ctx.beginPath();ctx.arc(cx,cy,R+7,0,7);ctx.stroke();
    ctx.strokeStyle=rgba(INK,.28*A);ctx.beginPath();ctx.moveTo(cx-R,cy);ctx.lineTo(cx+R,cy);ctx.moveTo(cx,cy-R);ctx.lineTo(cx,cy+R);ctx.stroke();
    for(const p of pins)pin(p.x,p.y,p.e,S);
    // the stage has stopped turning by the time the names come in
    const rf=this.ROT[0]+this.ROT[1],cf=Math.cos(rf),sf=Math.sin(rf);
    return{mode:'below',gap:this.gap,pts:this.pr.map(m=>{const g=this.cells[m.g];return{x:cx+R*(g.cx*cf-g.cy*sf),y:cy+R*(g.cx*sf+g.cy*cf),align:'below'};})};
  }
};

/* ---------- focus: a focus pull ---------- */
// js/funnel.js's field of 174 dots, each at its own depth. It comes into focus as it lights up; the focus then racks
// onto the 19 and the rest go soft; then onto the four, which turn copper and are named where they stand.
const FOCUS={key:'Each dot is one target',
  layout(f){
    const top=f.y+KEYH,gw=f.w,gh=f.h-KEYH;
    const cols=clamp(Math.round(Math.sqrt(TOTAL*gw/gh)),8,29),rows=Math.ceil(TOTAL/cols);
    const sp=Math.min(gw/cols,gh/rows),ox=f.x+(gw-sp*(cols-1))/2,oy=top+(gh-sp*(rows-1))/2,R=clamp(sp*.15,2,4.5);
    items.forEach(m=>{const c=m.i%cols,rw=Math.floor(m.i/cols);m.gx=ox+c*sp;m.gy=oy+rw*sp;m.o=.82*(c/(cols-1)*.55+rw/Math.max(1,rows-1)*.45)+.12*m.j;});
    this.pr=items.filter(m=>m.kind===2).sort((a,b)=>a.i-b.i);this.pr.forEach((m,k)=>{m.o3=k/PRIORITY;});
    this.R=R;this.sprites=this.bake(R);
  },
  // a disc of light for each blur, from sharp to soft, dimmer as it spreads (as an out-of-focus point is)
  bake(R){
    const K=24,out=[];
    for(let k=0;k<K;k++){
      const b=k/(K-1),rb=R*(1+3.4*b),fe=.6+rb*.45*b,h=rb+fe+1,px=Math.ceil(h*2*dpr);
      const c=d.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');x.scale(px/(2*h),px/(2*h));
      const g=x.createRadialGradient(h,h,0,h,h,rb+fe),a=Math.pow(R/rb,1.25);
      g.addColorStop(0,rgba(INK,a*.85));g.addColorStop(clamp((rb-fe)/(rb+fe)),rgba(INK,a));g.addColorStop(1,rgba(INK,0));
      x.fillStyle=g;x.fillRect(0,0,2*h,2*h);out.push({c,h});
    }
    return out;
  },
  draw(S){
    const {R,sprites}=this,K=sprites.length,pins=[];
    for(const pass of [0,1,2])for(const m of items){
      if(m.kind!==pass)continue;
      const u0=clamp((S.reveal*1.12-m.o)/.12),z=m.c;
      let b=lerp(1,.06+.2*z,u0),al=lerp(.35,.92,u0),r=R;
      if(m.kind===0){b=lerp(b,lerp(.55+.45*z,.75+.25*z,S.lift),S.select);al*=1-.35*S.select-.15*S.lift;}
      else{
        b=lerp(b,0,S.select);r=R*(1+.3*S.select);
        if(m.kind===1){b=lerp(b,.5+.3*z,S.lift);al*=1-.2*S.lift;}
        else{const e=ease(clamp((S.lift-m.o3*.3)/.7));if(e>0){pins.push({x:m.gx,y:m.gy,e});if(e>.99)continue;ctx.fillStyle=rgba(mix(INK,CU,e),1);dot(m.gx,m.gy,lerp(r,5,e));ctx.fill();continue;}}
      }
      const s=sprites[Math.round(clamp(b)*(K-1))];
      const k=r/R;ctx.globalAlpha=clamp(al);ctx.drawImage(s.c,m.gx-s.h*k,m.gy-s.h*k,2*s.h*k,2*s.h*k);
    }
    ctx.globalAlpha=1;
    for(const p of pins)pin(p.x,p.y,p.e,S);
    return{mode:'below',gap:18,pts:this.pr.map(m=>({x:m.gx,y:m.gy,align:'below'}))};
  }
};
const FXS={sieve:SIEVE,strata:STRATA,scale:SCALE,tally:TALLY,index:INDEX,needles:NEEDLES,dial:DIAL,flight:FLIGHT,flap:FLAP,numeral:NUMERAL,polars:POLARS,focus:FOCUS}[FX]||SIEVE;

/* ---------- layout (as js/funnel.js) ---------- */
let W=0,H=0,dpr=1,fr=null,active=false,shown=-1;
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
  frameEl.style.flex='';fz.classList.add('fz-on','fz-measure');
  const stacked=getComputedStyle(ui).display==='flex';
  let {fh,fits}=measure();
  const r=stage.getBoundingClientRect(),f=frameEl.getBoundingClientRect();
  const gut=parseFloat(getComputedStyle(ui).paddingLeft)||16,inL=f.left<=r.left+1?gut:0,inR=f.right>=r.right-1?gut:0;
  steps.forEach((e,j)=>e.classList.toggle('on',j===Math.max(0,shown)));
  if(fh<Math.min(170,innerHeight*.22))fits=false;
  if(stacked&&fits)frameEl.style.flex=`0 0 ${Math.floor(fh)}px`;
  fz.classList.remove('fz-measure');
  active=fits;fz.classList.toggle('fz-on',active);
  if(!active){siteEls.forEach(el=>{el.style.opacity='';el.style.transform='';});return;}
  const f2=frameEl.getBoundingClientRect();
  dpr=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;
  if(canvas.width!==Math.round(W*dpr)||canvas.height!==Math.round(H*dpr)){canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);}
  const pad=Math.min(20,f2.height*.05);
  fr={x:f2.left-r.left+inL,y:f2.top-r.top+pad,w:f2.width-inL-inR,h:f2.height-2*pad};
  for(const s of siteEls)s._w=s.offsetWidth;
  FXS.layout(fr);
  cur=-1;
}

/* ---------- drawing ---------- */
let target=0,cur=-1,raf=0;
function draw(){
  raf=0;if(!active)return;
  const t=stepped?HOLD[stageAt(target)]:target;
  cur=cur<0||stepped?t:cur+(t-cur)*.32;
  if(Math.abs(t-cur)<.0004)cur=t;
  const S=score(cur);
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  ctx.font='12px "Martian Mono", ui-monospace, monospace';ctx.textBaseline='top';ctx.textAlign='left';
  if(FXS.key){ctx.fillStyle=rgba(KEYC,1);ctx.fillText(FXS.key,fr.x,fr.y);}
  names(S,FXS.draw(S));
  const n=stageAt(cur);
  if(n!==shown){shown=n;steps.forEach((el,i)=>{el.classList.toggle('on',i===n);el.classList.toggle('done',i<n);});}
  list.style.setProperty('--p',(stepped?(n+1)/3:clamp(cur/.95)).toFixed(4));
  if(cur!==t)raf=requestAnimationFrame(draw);
}
// each name under its pin (in a tight row, every other one above it) or, for the bands, to their right
function names(S,P){
  const LH=20;let tight=false;
  if(P.mode==='below'&&P.pts.length>1&&!P.pts[0].align){const sp=Math.abs(P.pts[1].x-P.pts[0].x);tight=siteEls.some(s=>(s._w||80)>sp-12);}
  siteEls.forEach((el,k)=>{
    const st=el.style,p=P.pts[k];
    if(P.mode==='hide'){st.opacity='0';return;} // the picture writes the names itself
    st.opacity=S.names.toFixed(3);if(S.names<=0||!p)return;
    const w=el._w||80,al=p.align||P.mode,g=P.gap;let bx,by;
    if(al==='right'){bx=p.x+g;by=p.y-LH/2;}
    else if(al==='left'){bx=p.x-g-w;by=p.y-LH/2;}
    else if(al==='center'){bx=p.x-w/2;by=p.y-LH/2;}
    else if(al==='above'){bx=p.x-w/2;by=p.y-g-LH;}
    else{const up=tight&&k%2===1;bx=p.x-w/2;by=up?p.y-g-LH-(P.upExtra||0):p.y+g;}
    bx=clamp(bx,fr.x,fr.x+fr.w-w);
    st.transform=`translate(${bx.toFixed(1)}px,${by.toFixed(1)}px)`;
  });
}

/* ---------- scroll ---------- */
function progress(){const r=fz.getBoundingClientRect(),run=r.height-innerHeight;return run>0?clamp(-r.top/run):0;}
function queue(){if(!active)return;target=progress();if(!raf)raf=requestAnimationFrame(draw);}
addEventListener('scroll',queue,{passive:true});
addEventListener('resize',()=>{layout();queue();});
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(()=>{layout();queue();});
layout();
steps.forEach((el,i)=>{el.classList.toggle('on',i===0);});shown=0;
queue();
})();
