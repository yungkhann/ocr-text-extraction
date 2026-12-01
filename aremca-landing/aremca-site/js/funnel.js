/* AREMCA - the traction funnel: the archive drawer of prospect files.
 * A steel drawer pulled from a records cabinet, holding 174 prospect files (one dossier folder for each prospect), a
 * pressboard divider every ten, drawn in perspective on a 2D canvas while the section's stage stays in view:
 *   prospects listed    the drawer slides out as the 174 files are filed into it; the front file is the lit one;
 *   sites explored      19 files are drawn up: a copper tab and their label plate;
 *   sites selected      four come out of the drawer and lie open, each carrying only its name: the metals and the
 *                       descriptor are the licence cards' (#licences), so the file hands off to its card. The drawer
 *                       goes back into the dark. Each open file is a real link to its licence on the map below
 *                       (it selects that licence).
 * Which files are chosen comes from a fixed seed and means nothing on its own: the picture counts, it does not locate or
 * rank. File numbers are the files' places in the drawer, not prospect references. The canvas is hidden from assistive
 * technology; the list carries the figures and the names, and the four links carry the names.
 * Pointer: on a device that hovers, the file under the pointer lifts a little, shows its plate, and a note says what it
 * stands for ("One of 174 prospects listed", and once they are drawn up "One of the 19 sites acquired and explored").
 * The plate numbers and which files are drawn up are illustrative; the tooltip never names them.
 * Tiers:
 *   - no JS, no canvas, or a window too short for the stage (text zoom, landscape phones): the full list, every figure
 *     and caption shown;
 *   - reduced motion, Save-Data or a low-power device (under 4 GB memory or 4 cores): the three settled states, switched
 *     as the stage scrolls; hover changes without motion;
 *   - otherwise: the scroll-linked drawing.
 * It redraws only while the scroll position or a hover changes, at most once a frame; nothing loops. Canvas text keeps
 * the page's 11px floor: below it a label is left out, never shrunk. */
(function(){
'use strict';
const d=document,nav=navigator,fz=d.getElementById('fz');
if(!fz)return;
const steps=[...fz.querySelectorAll('.fz-step')],siteEls=[...fz.querySelectorAll('.fz-sites li')];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const ramp=(p,a,b)=>ease(clamp((p-a)/(b-a)));
const lerp=(a,b,t)=>a+(b-a)*t;
const out3=t=>1-Math.pow(1-t,3);
const mix=(c1,c2,t)=>c1.map((v,k)=>lerp(v,c2[k],t));
const pad=n=>String(n).padStart(3,'0');

/* ---------- the files: 174 prospects, 19 of them explored, 4 of those the priority sites ---------- */
const TOTAL=174,EXPLORED=19,PRIORITY=4;
const gen=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const rnd=gen(20261031),look=gen(1105); // the second seed only shapes the drawing (jitter, covers), never the selection
const items=[...Array(TOTAL)].map((_,i)=>({i,kind:0,j:rnd()}));
(()=>{
  // the explored sites, spread through the drawer: in a shuffled order, each kept if it is five places from the others
  const kept=[];
  for(const m of [...items].sort((a,b)=>a.j-b.j))if(kept.length<EXPLORED&&kept.every(k=>Math.abs(k-m.i)>=5))kept.push(m.i);
  kept.sort((a,b)=>a-b).forEach(i=>{items[i].kind=1;});
  // the priority sites, spread through the explored ones
  [2,7,12,16].forEach(k=>{items[kept[k]].kind=2;});
})();
const KEY='Each folder is one prospect';
items.forEach(m=>{m.a=look();m.b=look();m.c=look();m.cov=Math.floor(look()*4);m.tab=look();m.tw=.16+.12*look();m.no=pad(m.i+1);m.hv=0;});

const canvas=fz.querySelector('.fz-canvas'),ctx=canvas&&canvas.getContext&&canvas.getContext('2d');
if(!ctx)return;
const stage=fz.querySelector('.fz-stage'),frameEl=fz.querySelector('.fz-frame'),list=fz.querySelector('.fz-steps'),ui=fz.querySelector('.fz-ui');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lite=!!((nav.connection&&nav.connection.saveData)||(nav.deviceMemory&&nav.deviceMemory<4)||(nav.hardwareConcurrency&&nav.hardwareConcurrency<4));
const stepped=reduce||lite;
if(stepped)fz.classList.add('fz-stepped');
const hoverable=matchMedia('(hover: hover) and (pointer: fine)');

/* ---------- the score: what each scroll position shows ---------- */
const HOLD=[.3,.62,.95];           // a settled moment inside each stage (the stepped tier shows only these)
const SWITCH=[.36,.68];            // where the list moves on to the next stage
const stageAt=p=>p<SWITCH[0]?0:p<SWITCH[1]?1:2;
// the drawer fills while the section scrolls into view (negative progress, -.3 to 0), so it is full by the time the
// stage pins: the frame is never empty (owner request, 2026-12-02)
const score=p=>({reveal:ramp(p,-.26,-.03),select:ramp(p,.38,.56),lift:ramp(p,.7,.84),pulse:clamp((p-.82)/.14)});

/* ---------- materials ---------- */
const GROUND=[6,20,38],CU=[229,161,109],CUD=[184,104,52],CUT=[140,76,36],KEYC=[169,182,207],
  STEEL=[17,37,70],WALL=[11,27,54],STEELHI=[120,138,168],PRESS=[46,64,92],
  // archive board: slate, grey board, faded kraft-grey and blue-grey covers; aged paper inside; a warm white record sheet
  COVERS=[[112,132,158],[128,128,126],[150,136,112],[112,130,122]],PAPERA=[219,211,193],SHEET=[240,236,226],
  INKD=[16,24,40],INK2=[66,72,86],INK3=[86,92,104];
const MONO='"Martian Mono", ui-monospace, monospace',SANS='"EB Garamond", Garamond, serif',FLOOR=11;
const rgba=(c,a)=>`rgba(${c.map(Math.round).join(',')},${clamp(a).toFixed(3)})`;
const SITE={};
d.querySelectorAll('.site').forEach(b=>{const q=s=>{const el=b.querySelector(s);return el?el.textContent.trim():'';};const n=q('.site-n');if(n)SITE[n]={metals:q('.site-p'),desc:q('.site-m'),btn:b};});
const label=k=>{const el=steps[k]&&steps[k].querySelector('.fz-l');return el?el.textContent.trim():'';};
const track=v=>{if('letterSpacing' in ctx)ctx.letterSpacing=v;};
function wrap(text,maxw,max){
  const words=text.split(' '),lines=[];let l='';
  for(const wd of words){const t=l?l+' '+wd:wd;if(ctx.measureText(t).width>maxw&&l){lines.push(l);l=wd;}else l=t;}
  if(l)lines.push(l);return lines.length<=max?lines:null;
}

/* ---------- a prospect file standing in the drawer ----------
   Drawn at its depth's scale s about its centre, leaning back by `lean` at the top. From back to front: the back cover
   with its tab (copper once the file is drawn up), two sheets of aged paper showing above the front cover, the front
   cover with a light fold along its top edge, and on the lit files a label plate. Flat fills and hairlines only: no
   grain, no shading (owner decision C1, 2026-12-02); depth comes from scale and tone. An explored file is marked by
   its copper tab alone. */
let U={};  // per-layout constants in front-scale units: the file's width and height and the cached gradients
function dfold(o){
  const {cw,ch,sk}=U,L=-cw/2,T=-ch/2,R=cw/2,B=ch/2,s=o.s,cov=COVERS[o.cov];
  const tone=clamp(o.tone+.14*o.hv),backC=mix(GROUND,cov,tone*.78),frontC=mix(GROUND,cov,tone),paper=mix(GROUND,PAPERA,clamp(tone*1.2));
  ctx.save();ctx.translate(o.x,o.y);ctx.transform(1,0,-sk/ch,1,0,0);ctx.scale(s,s);ctx.globalAlpha=o.alpha;
  // the back cover, a hair to the right so the folder shows its thickness, and its tab
  const tw=cw*(o.twf||.22),th=ch*.085,tx=L+cw*.04+o.tab*(cw*.92-tw);
  ctx.fillStyle=rgba(backC,1);ctx.fillRect(L+cw*.006,T,cw,ch);
  ctx.beginPath();ctx.moveTo(tx,T+.5);ctx.lineTo(tx+th*.5,T-th);ctx.lineTo(tx+tw-th*.5,T-th);ctx.lineTo(tx+tw,T+.5);ctx.closePath();
  ctx.fillStyle=rgba(o.flag>0?mix(backC,CU,.85*o.flag):backC,1);ctx.fill();
  // the papers
  ctx.fillStyle=rgba(paper,1);ctx.fillRect(L+cw*.022,T+ch*.026,cw*.95,ch*.08);
  ctx.fillStyle=rgba(mix(paper,GROUND,.18),1);ctx.fillRect(L+cw*.034,T+ch*.044,cw*.93,ch*.06);
  // the front cover, its fold, its shadow
  const fy=T+ch*.062;
  ctx.fillStyle=rgba(frontC,1);ctx.fillRect(L,fy,cw,B-fy);
  ctx.lineWidth=1.2/s;ctx.strokeStyle=rgba(mix(frontC,PAPERA,.35),.9);ctx.beginPath();ctx.moveTo(L,fy+.5/s);ctx.lineTo(R,fy+.5/s);ctx.stroke();
  if(o.hv>.01){ctx.lineWidth=1/s;ctx.strokeStyle=rgba(PAPERA,.45*o.hv);ctx.strokeRect(L,fy,cw,B-fy);}
  // the label plate: "Prospect file" and its place in the drawer
  if(o.det>.01){
    const px=L+cw*.07,py=fy+ch*.12,pw=cw*.42,ph=ch*.24,pc=mix(frontC,PAPERA,.78);
    ctx.globalAlpha=o.alpha*o.det;
    ctx.fillStyle=rgba(pc,1);ctx.fillRect(px,py,pw,ph);
    ctx.lineWidth=1/s;ctx.strokeStyle=rgba(mix(pc,INKD,.25),1);ctx.strokeRect(px,py,pw,ph);
    ctx.beginPath();ctx.moveTo(px+pw*.08,py+ph*.62);ctx.lineTo(px+pw*.92,py+ph*.62);ctx.stroke();
    const f1=ch*.062,f2=ch*.1;
    ctx.textBaseline='alphabetic';ctx.textAlign='left';
    if(f1*s>=FLOOR){ctx.font=`400 ${f1.toFixed(1)}px ${SANS}`;ctx.fillStyle=rgba(INK3,1);ctx.fillText('Prospect file',px+pw*.08,py+ph*.42);}
    if(f2*s>=FLOOR){ctx.font=`500 ${f2.toFixed(1)}px ${SANS}`;ctx.fillStyle=rgba(INKD,1);ctx.fillText('No. '+o.no,px+pw*.08,py+ph*.9);}
    else{ctx.fillStyle=rgba(mix(pc,INKD,.55),1);ctx.fillRect(px+pw*.08,py+ph*.74,pw*.38,ph*.1);}
    if(f1*s<FLOOR){ctx.fillStyle=rgba(mix(pc,INKD,.35),1);ctx.fillRect(px+pw*.08,py+ph*.3,pw*.5,ph*.08);}
    // the cover's printed form: ruled fields below the plate, and the tie on its open edge
    ctx.globalAlpha=o.alpha*o.det*.55;ctx.lineWidth=1/s;ctx.strokeStyle=rgba(mix(frontC,PAPERA,.5),1);ctx.beginPath();
    for(let k=0;k<3;k++){const yy=py+ph+ch*(.1+.075*k);ctx.moveTo(px,yy);ctx.lineTo(px+(k===2?pw*.6:cw*.83),yy);}
    ctx.stroke();
    ctx.globalAlpha=o.alpha*o.det*.8;ctx.strokeStyle=rgba(mix(frontC,PAPERA,.62),1);ctx.lineWidth=1.3/s;ctx.beginPath();
    ctx.moveTo(R,fy+ch*.5);ctx.quadraticCurveTo(R-cw*.05,fy+ch*.53,R-cw*.035,fy+ch*.62);ctx.stroke();
    ctx.globalAlpha=o.alpha;
  }
  ctx.restore();
}
// a pressboard divider every ten files: taller, darker, its tall tab carrying the range of the ten behind it
function dguide(o){
  const {cw,ch,sk}=U,L=-cw/2,T=-ch/2-ch*.03,B=ch/2,s=o.s,c=mix(GROUND,PRESS,o.tone);
  ctx.save();ctx.translate(o.x,o.y);ctx.transform(1,0,-sk/ch,1,0,0);ctx.scale(s,s);ctx.globalAlpha=o.alpha;
  const tw=cw*.2,th=ch*.15,tx=L+cw*.03+o.slot*(cw*.94-tw);
  ctx.beginPath();ctx.moveTo(L,B);ctx.lineTo(L,T);ctx.lineTo(tx,T);ctx.lineTo(tx+th*.3,T-th);ctx.lineTo(tx+tw-th*.3,T-th);ctx.lineTo(tx+tw,T);ctx.lineTo(cw/2,T);ctx.lineTo(cw/2,B);ctx.closePath();
  ctx.fillStyle=rgba(c,1);ctx.fill();
  ctx.lineWidth=1/s;ctx.strokeStyle=rgba(mix(c,STEELHI,.5),.8);ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(tx,T);ctx.lineTo(tx+th*.3,T-th);ctx.lineTo(tx+tw-th*.3,T-th);ctx.lineTo(tx+tw,T);ctx.lineTo(cw/2,T);ctx.stroke();
  const f=th*.46;
  if(f*s>=FLOOR&&o.text>.01){ctx.globalAlpha=o.alpha*o.text;ctx.font=`500 ${f.toFixed(1)}px ${MONO}`;ctx.fillStyle=rgba(mix(c,PAPERA,.8),1);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(o.range,tx+tw/2,T-th/2+.5);}
  ctx.restore();
}
// an open file, out of the drawer: its cover beneath, a copper tab, the record sheet on top, lit as it comes out; the
// name once it lies flat, and the link's words at its foot. The metals and the descriptor are the licence cards' to
// show (audit C3, 2026-12-02: the four were shown twice in two card systems); the file hands off to its card
function rcard(o){
  const w=o.w,h=o.h,L=-w/2,T=-h/2,face=mix(GROUND,SHEET,o.tone),px=Math.max(12,w*.065);
  ctx.save();ctx.translate(o.x,o.y);if(o.lean)ctx.transform(1,0,-o.lean/h,1,0,0);
  // the cover, open beneath the sheet, and its copper tab
  const cv=mix(GROUND,COVERS[o.cov],clamp(.25+.35*o.tone));
  if(o.shadow>0){ctx.shadowColor=`rgba(0,4,16,${(.42*o.shadow).toFixed(3)})`;ctx.shadowBlur=18*o.shadow;ctx.shadowOffsetY=7*o.shadow;}
  ctx.fillStyle=rgba(cv,1);ctx.fillRect(L,T,w,h);
  ctx.shadowColor='transparent';ctx.shadowBlur=ctx.shadowOffsetY=0;
  const tw=w*.2,th=Math.max(6,h*.06),tx=L+w*.74;
  ctx.fillStyle=rgba(mix(cv,CU,.9*o.det),1);ctx.beginPath();ctx.moveTo(tx,T);ctx.lineTo(tx+th*.5,T-th);ctx.lineTo(tx+tw-th*.5,T-th);ctx.lineTo(tx+tw,T);ctx.closePath();ctx.fill();
  // the sheet
  ctx.fillStyle=rgba(face,1);ctx.fillRect(L,T,w,h);
  if(o.tone<1){ctx.lineWidth=1;ctx.strokeStyle=rgba(mix(GROUND,SHEET,Math.min(1,o.tone*2+.06)),.8*(1-o.tone));ctx.strokeRect(L+.5,T+.5,w-1,h-1);}
  const r=o.rev||0;
  if(r>0){
    const at=t0=>clamp((r-t0)/.35);
    ctx.textAlign='left';ctx.textBaseline='alphabetic';
    // the name, and a hairline under it
    const fs=clamp(h*.2,17,32),ny=T+px*.4+fs;
    ctx.font=`500 ${fs.toFixed(1)}px ${SANS}`;track(`${(-fs*.01).toFixed(2)}px`);
    ctx.fillStyle=rgba(INKD,at(0));ctx.fillText(o.name,L+px,ny);track('0px');
    const ry=Math.round(ny+fs*.36)+.5;
    ctx.lineWidth=1;ctx.strokeStyle=rgba(mix(face,INKD,.14),at(.1));ctx.beginPath();ctx.moveTo(L+px,ry);ctx.lineTo(L+w-px,ry);ctx.stroke();
    // the link's words, under the name's rule
    const lfs=clamp(h*.07,14,16);ctx.font=`500 ${lfs.toFixed(1)}px ${SANS}`;
    const foot=Math.min(T+h-px*.7,ry+lfs*2.1),txt='See on the licence map',tw2=ctx.measureText(txt).width;
    ctx.fillStyle=rgba(CUT,at(.6));ctx.fillText(txt,L+px,foot);
    if(o.hov>0||o.focus){ctx.fillRect(L+px,foot+3,tw2*Math.max(o.hov,o.focus?1:0),1);}
  }
  ctx.restore();
}

const DRAWER={key:KEY,
  layout(f){
    const narrow=f.w<600,top=f.y+30;
    const cw=narrow?f.w*.5:Math.min(f.w*.42,560),ch=cw*.62,sk=ch*.07,lift=ch*.42,K=.34,sB=1/(1+K);
    const gh=f.y+f.h-top,by=f.y+f.h-ch*.1;
    // the drawer runs back and up as far as the height allows, in perspective (the back at three quarters' scale);
    // room is kept above its back for a file drawn up
    const bx=f.x+cw*.07;
    const rise=clamp(by-top-(ch*1.12+lift)*sB-ch*.12,30,gh*.66);
    const span=Math.max(rise*.5,f.x+f.w-bx-(cw*1.12)*sB-cw*.06);
    const Ld=Math.hypot(span,rise);
    U={cw,ch,sk,lift,K,sB,Ld,ux:span/Ld,uy:-rise/Ld,bx,by,narrow,f,g:cw*.035,tw:Math.max(2,cw*.012),hw:ch*.46,hp:ch*.56,
      dF:-Math.max(5,cw*.03),dP:Math.max(3,cw*.022),dB:Ld*1.0};
    // the drawing's top, for the key just above it
    this.keyY=clamp(by-rise-(ch*1.12+lift)*sB-34,f.y,f.y+f.h*.3);
    const dd0=Ld*.965/(TOTAL-1);
    items.forEach(m=>{m.dd=(TOTAL-1-m.i)*dd0;m.o1=m.i/TOTAL;m.jx=(m.a-.5)*.8;m.jy=(m.b-.5)*.8;});
    // a divider in front of every tenth file, its tab stepping across in four places
    this.guides=[];for(let i=0;i<TOTAL;i+=10)this.guides.push({i,dd:(TOTAL-1-i)*dd0+dd0*.5,slot:(i/10)%4/3,range:`${pad(i+1)}-${pad(Math.min(TOTAL,i+10))}`,o1:i/TOTAL});
    items.filter(m=>m.kind>0).forEach((m,k)=>{m.o2=k/EXPLORED;});
    // the four open files: two by two at every width
    const gap=Math.max(12,f.w*.025);let rw,rh;
    const ah=f.h-34;
    if(narrow){rw=(f.w-gap)/2;rh=Math.min(Math.max(rw*.52,84),(ah-gap)/2);}
    else{rw=Math.min((f.w-gap)/2,(ah*.94-gap)/.52,480);rh=rw*.26;}
    const gx=f.x+(f.w-2*rw-gap)/2,gy=f.y+30+(ah-2*rh-gap)/2;
    const slot=k=>[gx+(k%2)*(rw+gap)+rw/2,gy+(k>>1)*(rh+gap)+rh/2];
    this.rw=rw;this.rh=rh;
    // the nearest comes out first; the names in the list's order
    this.pr=items.filter(m=>m.kind===2).sort((a,b)=>b.i-a.i);
    this.pr.forEach((m,k)=>{const s=slot(k),nm=siteEls[k]?siteEls[k].textContent.trim():'',si=SITE[nm]||{};
      Object.assign(m,{o3:k/PRIORITY,k,sx:s[0],sy:s[1],name:nm,metals:si.metals||'',desc:si.desc||'',btn:si.btn||null});});
    this.lab=label(0);
    links.place(this.pr,rw,rh);
  },
  // a point of the drawer: x across it, y up from its floor, dd back along it (front-scale units), in perspective
  P(x,y,dd){
    const {K,sB,Ld,ux,uy,bx,by}=U,s=1/(1+K*Math.max(-.2,dd/Ld)),pos=Ld*(1-s)/(1-sB);
    return[bx+pos*ux+x*s,by+pos*uy-y*s,s];
  },
  draw(S){
    const {cw,ch,sk,lift,g,tw,hw,hp,dF,dP,dB,f}=U,P=this.P.bind(this);
    const open=out3(ramp(S.reveal,0,.4)),dOff=(1-open)*cw*.35,A=clamp(S.reveal/.06);
    const Q=(x,y,dd)=>P(x,y,dd+dOff);
    const quad=q=>{ctx.beginPath();ctx.moveTo(q[0][0],q[0][1]);for(let k=1;k<q.length;k++)ctx.lineTo(q[k][0],q[k][1]);ctx.closePath();};
    const edge=rgba(mix(STEEL,STEELHI,.35),A),xl=-g-tw,xr=cw+g+tw,df=dF-dP;
    ctx.lineWidth=1;
    // the drawer's shadow, under its length
    ctx.save();ctx.shadowColor=`rgba(0,3,12,${(.55*A).toFixed(3)})`;ctx.shadowBlur=28;ctx.shadowOffsetY=ch*.08;
    quad([Q(xl,0,df),Q(xr,0,df),Q(xr,0,dB),Q(xl,0,dB)]);ctx.fillStyle=rgba(WALL,A);ctx.fill();ctx.restore();
    // the back plate and the left wall's inner face, flat
    quad([Q(-g,0,dB),Q(cw+g,0,dB),Q(cw+g,hw,dB),Q(-g,hw,dB)]);ctx.fillStyle=rgba([8,20,42],A);ctx.fill();ctx.strokeStyle=edge;ctx.stroke();
    quad([Q(-g,0,df),Q(-g,0,dB),Q(-g,hw,dB),Q(-g,hw,df)]);
    ctx.fillStyle=rgba([13,28,53],A);ctx.fill();
    quad([Q(xl,hw,df),Q(xl,hw,dB),Q(-g,hw,dB),Q(-g,hw,df)]);ctx.fillStyle=rgba(mix(WALL,STEELHI,.28),A);ctx.fill();
    // the files and dividers, back to front, each covering the foot of the one behind
    const out=[],seq=[];
    for(const m of items)seq.push(m);
    for(const gd of this.guides)seq.push(gd);
    seq.sort((a,b)=>b.dd-a.dd);
    const hovering=hov.i>=0&&S.lift<.15;
    for(const m of seq){
      const u0=clamp((S.reveal*1.1-m.o1)/.1);if(u0<=0){if(m.i!==undefined&&m.kind!==undefined)m.vis=false;continue;}
      const depthT=m.dd/U.Ld,toneBase=(.6-.28*depthT)*(1-.45*S.lift);
      if(m.range){ // a divider
        const ly=-ch*.7*(1-out3(u0));const [x,y,s]=Q(cw/2+sk/2,ly+ch/2,m.dd);
        dguide({x,y,s,tone:toneBase*.9,alpha:clamp(u0*6),slot:m.slot,range:m.range,text:m.i>=160&&U.f.w>=900?1-S.select:0});continue;
      }
      const front=m.i===TOTAL-1;
      let ly=-m.jy-ch*.7*(1-out3(u0)),tone=front?.66*(1-.45*S.lift):toneBase,det=front?1:0,flag=0,tex=front?.9:0;
      if(m.kind===0){tone*=1-.32*S.select;if(front){det*=1-S.select;}}
      else{
        const e1=out3(clamp((S.select-m.o2*.3)/.7));ly+=lift*e1;tone=lerp(tone,.62*(1-.45*S.lift),e1);det=Math.max(det,e1);flag=e1;tex=Math.max(tex,.8*e1);
        if(m.kind===2){
          const u2=clamp((S.lift-m.o3*.3)/.7);
          ly+=ch*1.1*ease(clamp(u2/.35));
          if(u2>.35){const [x,y,s]=Q(cw/2+sk/2+m.jx,ly+ch/2,m.dd);m.vis=false;out.push({m,b:ease(clamp((u2-.35)/.65)),x,y,s,tone});continue;}
        }
      }
      // hover: the file under the pointer rises a little and is lit
      const ht=hovering&&hov.i===m.i?1:0;m.hv=stepped?ht:m.hv+(ht-m.hv)*.35;if(Math.abs(ht-m.hv)<.01)m.hv=ht;else anim=true;
      ly+=ch*.07*m.hv;det=Math.max(det,m.hv);tex=Math.max(tex,.7*m.hv);
      const [x,y,s]=Q(cw/2+sk/2+m.jx,ly+ch/2,m.dd);
      Object.assign(m,{vis:true,hx:x,hy:y,hs:s});
      dfold({x,y,s,tone,alpha:clamp(u0*6),det,flag,tex,cov:m.cov,tab:m.tab,twf:m.tw,no:m.no,hv:m.hv});
    }
    // the right side and the front, plain steel: a label holder with the drawer's name, a bar pull, the rod's nut
    quad([Q(xr,0,df),Q(xr,0,dB),Q(xr,hw,dB),Q(xr,hw,df)]);
    ctx.fillStyle=rgba(mix(WALL,STEELHI,.06),A);ctx.fill();
    quad([Q(cw+g,hw,df),Q(cw+g,hw,dB),Q(xr,hw,dB),Q(xr,hw,df)]);ctx.fillStyle=rgba(mix(WALL,STEELHI,.34),A);ctx.fill();
    quad([Q(xl,hp,df),Q(xr,hp,df),Q(xr,hp,dF),Q(xl,hp,dF)]);ctx.fillStyle=rgba(mix(STEEL,STEELHI,.32),A);ctx.fill();
    quad([Q(xl,-ch*.05,df),Q(xr,-ch*.05,df),Q(xr,hp,df),Q(xl,hp,df)]);
    ctx.fillStyle=rgba(mix(STEEL,STEELHI,.06),A);ctx.fill();ctx.strokeStyle=edge;ctx.stroke();
    const [fx,fy,fs]=Q(cw/2,0,df),lw=cw*.62*fs,lh=hp*.27*fs,ly0=fy-hp*.64*fs,hi=rgba(mix(STEEL,STEELHI,.75),A);
    const la=A*(1-S.lift);
    let lfs=Math.min(15,lh*.5);ctx.font=`500 ${lfs.toFixed(1)}px ${SANS}`;
    const lmw=ctx.measureText(this.lab).width;if(lmw>lw*.88){lfs*=lw*.88/lmw;ctx.font=`500 ${lfs.toFixed(1)}px ${SANS}`;}
    if(lfs>=FLOOR&&la>.01){
      ctx.strokeStyle=rgba(mix(STEEL,STEELHI,.75),la);ctx.lineWidth=1;ctx.strokeRect(Math.round(fx-lw/2)+.5,Math.round(ly0-lh/2)+.5,Math.round(lw),Math.round(lh));
      ctx.fillStyle=rgba(mix(STEEL,GROUND,.3),la);ctx.fillRect(Math.round(fx-lw/2)+1,Math.round(ly0-lh/2)+1,Math.round(lw)-1,Math.round(lh)-1);
      ctx.fillStyle=rgba(KEYC,.92*la);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(this.lab,fx,ly0+.5);}
    track('0px');
    const py=fy-hp*.32*fs,pw=cw*.24*fs;
    ctx.strokeStyle=hi;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(fx-pw/2,py);ctx.lineTo(fx+pw/2,py);ctx.stroke();
    ctx.lineWidth=1;ctx.beginPath();for(const sx of [-1,1]){ctx.moveTo(fx+sx*pw*.42,py);ctx.lineTo(fx+sx*pw*.42,py+hp*.06*fs);}ctx.stroke();
    ctx.beginPath();ctx.arc(fx,fy-hp*.1*fs,Math.max(1.8,cw*.011),0,7);ctx.stroke();
    // once the four are out the drawer goes back into the dark
    const vl=.82*ease(S.lift);if(vl>0){ctx.fillStyle=rgba(GROUND,vl);ctx.fillRect(f.x-40,f.y+26,f.w+80,f.h);}
    // the four, out of the drawer and into the light, read in order
    const Tq=ramp(S.pulse,0,.85)*2.5;
    out.sort((a,b)=>a.m.k-b.m.k);
    for(const o of out){
      const {m,b}=o;
      rcard({x:lerp(o.x,m.sx,b),y:lerp(o.y,m.sy,b)-Math.sin(Math.PI*b)*ch*.18,w:lerp(cw*o.s,this.rw,b),h:lerp(ch*o.s,this.rh,b),lean:lerp(sk*o.s,0,b),
        tone:lerp(o.tone,1,b),shadow:b,det:b,cov:m.cov,rev:clamp(Tq-.5*m.k),name:m.name,metals:m.metals,desc:m.desc,hov:links.hov===m.k?1:0,focus:links.focus===m.k});
    }
    links.show(Tq>.5);
    ctx.textAlign='left';ctx.textBaseline='top';
  }
};

/* ---------- the four open files are links: each selects its licence on the map below ---------- */
const links={hov:-1,focus:-1,el:null,as:[],on:false,
  build(){
    if(this.el)return;
    this.el=d.createElement('div');this.el.className='fz-files';stage.append(this.el);
  },
  place(pr,rw,rh){
    this.build();
    pr.forEach((m,k)=>{
      let a=this.as[k];
      if(!a){
        a=d.createElement('a');a.className='fz-file';a.href='#licences';
        a.addEventListener('pointerenter',()=>{links.hov=k;queue(true);});
        a.addEventListener('pointerleave',()=>{if(links.hov===k)links.hov=-1;queue(true);});
        a.addEventListener('focus',()=>{links.focus=k;
          // a keyboard user reaching a file before it is out: bring the track to the four
          if(!this.on){const r=fz.getBoundingClientRect(),run=r.height-innerHeight,y=scrollY+r.top+run*.95;
            if(window.aremcaLenis)window.aremcaLenis.scrollTo(y,{immediate:true});else scrollTo(0,y);}
          queue(true);});
        a.addEventListener('blur',()=>{if(links.focus===k)links.focus=-1;queue(true);});
        a.addEventListener('click',e=>{
          const mm=DRAWER.pr[k],btn=mm&&mm.btn;if(!btn)return;e.preventDefault();
          const lx=d.getElementById('licences');
          if(window.aremcaLenis)window.aremcaLenis.scrollTo(lx,{duration:reduce?0:1.2});else lx.scrollIntoView({behavior:reduce?'auto':'smooth'});
          if(btn.getAttribute('aria-pressed')!=='true')btn.click();
          btn.focus({preventScroll:true});
        });
        this.el.append(a);this.as[k]=a;
      }
      // a name the licence map does not carry gets no link (nothing to select)
      a.hidden=!m.name||!m.btn;
      a.setAttribute('aria-label',`${m.name}: see on the licence map`);
      a.style.width=`${Math.round(rw)}px`;a.style.height=`${Math.round(rh)}px`;
      a.style.transform=`translate(${Math.round(m.sx-rw/2)}px,${Math.round(m.sy-rh/2)}px)`;
    });
  },
  show(on){if(on===this.on)return;this.on=on;if(this.el)this.el.classList.toggle('on',on);}
};

/* ---------- hover: which file is under the pointer ---------- */
const hov={i:-1,x:0,y:0};
const tip=d.createElement('div');tip.className='fz-tip';tip.setAttribute('aria-hidden','true');stage.append(tip);
function pick(px,py){
  if(!U.cw)return -1;
  // front to back: the first file whose face (or tab) holds the point is the one seen there
  for(let i=TOTAL-1;i>=0;i--){
    const m=items[i];if(!m.vis)continue;
    const s=m.hs,dy=py-m.hy,ly=dy/s,lx=(px-m.hx)/s+U.sk/U.ch*ly;
    if(Math.abs(lx)<=U.cw/2&&ly>=-U.ch/2-U.ch*.085&&ly<=U.ch/2)return i;
  }
  return -1;
}
function showTip(S){
  const m=items[hov.i];
  if(hov.i<0||!m||!m.vis||S.lift>=.15){tip.classList.remove('on');return;}
  const second=m.kind>0&&S.select>.5?`<span>One of the ${EXPLORED} sites acquired and explored</span>`:'';
  tip.innerHTML=`One of ${TOTAL} prospects listed${second}`;
  const r=stage.getBoundingClientRect();
  tip.style.transform=`translate(${Math.round(hov.x-r.left)}px,${Math.round(hov.y-r.top-18)}px) translate(-50%,-100%)`;
  tip.classList.add('on');
}
frameEl.addEventListener('pointermove',e=>{
  if(!hoverable.matches||!active)return;
  const r=stage.getBoundingClientRect();hov.x=e.clientX;hov.y=e.clientY;
  const i=pick(e.clientX-r.left,e.clientY-r.top);
  if(i!==hov.i){hov.i=i;}
  queue(true);
});
frameEl.addEventListener('pointerleave',()=>{hov.i=-1;queue(true);});

/* ---------- layout ---------- */
let W=0,H=0,dpr=1,fr=null,active=false,shown=-1,anim=false;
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
  // the drawing keeps inside the page's gutters where the frame runs to the screen's edges (stacked layouts)
  const gut=parseFloat(getComputedStyle(ui).paddingLeft)||16,inL=f.left<=r.left+1?gut:0,inR=f.right>=r.right-1?gut:0;
  steps.forEach((e,j)=>e.classList.toggle('on',j===Math.max(0,shown)));
  if(fh<Math.min(170,innerHeight*.22))fits=false;
  if(stacked&&fits)frameEl.style.flex=`0 0 ${Math.floor(fh)}px`;
  fz.classList.remove('fz-measure');
  active=fits;fz.classList.toggle('fz-on',active);
  if(!active){links.show(false);tip.classList.remove('on');return;}
  const f2=frameEl.getBoundingClientRect();
  dpr=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;
  // the stage is 100svh, so a phone's toolbar showing or hiding does not reallocate the canvas
  if(canvas.width!==Math.round(W*dpr)||canvas.height!==Math.round(H*dpr)){canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);}
  const pad2=Math.min(20,f2.height*.05);
  fr={x:f2.left-r.left+inL,y:f2.top-r.top+pad2,w:f2.width-inL-inR,h:f2.height-2*pad2};
  DRAWER.layout(fr);
  cur=null;
}

/* ---------- drawing ---------- */
let target=0,cur=null,raf=0;
function draw(){
  raf=0;if(!active)return;
  const t=stepped?HOLD[stageAt(target)]:target;
  // a short follow smooths native touch scrolling; Lenis already smooths the wheel
  cur=cur===null||stepped?t:cur+(t-cur)*.32;
  if(Math.abs(t-cur)<.0004)cur=t;
  const S=score(cur);anim=false;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  // the key, just above the drawer
  DRAWER.draw(S);
  ctx.font='500 16px "EB Garamond", Garamond, serif';ctx.textBaseline='top';ctx.textAlign='left';
  ctx.fillStyle=rgba(KEYC,1-S.lift);ctx.fillText(DRAWER.key,fr.x,DRAWER.keyY);
  showTip(S);
  const n=stageAt(cur);
  if(n!==shown){shown=n;steps.forEach((el,i)=>{el.classList.toggle('on',i===n);el.classList.toggle('done',i<n);});}
  if(cur!==t||anim)raf=requestAnimationFrame(draw);
}

/* ---------- scroll ---------- */
// 0 to 1 while the stage is pinned; before that, -.3 to 0 as the section's top rises from the window's foot to its top
function progress(){const r=fz.getBoundingClientRect(),run=r.height-innerHeight;
  if(r.top>0)return -.3*clamp(r.top/innerHeight);return run>0?clamp(-r.top/run):0;}
function queue(keep){if(!active)return;if(keep!==true)target=progress();if(!raf)raf=requestAnimationFrame(draw);}
addEventListener('scroll',()=>{if(hov.i>=0){hov.i=-1;}queue();},{passive:true});
addEventListener('resize',()=>{layout();queue();});
// the stamps and the drawer's label are set in Martian Mono, which nothing else on the page may have loaded yet
const redraw=()=>{layout();queue();};
if(d.fonts){if(d.fonts.load)d.fonts.load('500 12px "Martian Mono"').then(redraw,()=>{});if(d.fonts.ready)d.fonts.ready.then(redraw);}
layout();
// the list is right before anything is drawn
steps.forEach((el,i)=>{el.classList.toggle('on',i===0);});shown=0;
queue();
})();
