/* site dock, blog edition */
function HudNav(nav){
  if(!nav) return;
  const frame=nav.querySelector(".hn-frame"), dock=nav.querySelector(".hn-dock"), cv=nav.querySelector(".hn-fx"), g=cv.getContext("2d"), items=[...nav.querySelectorAll(".hn-item")];
  const RM=matchMedia("(prefers-reduced-motion: reduce)"), IO="IntersectionObserver" in window;
  const routed=items.filter(a=>a.getAttribute("href").startsWith("#"));
  const targets=routed.map(a=>document.getElementById(a.getAttribute("href").slice(1)));
  const STEP=70;

  /* ---- icons rasterised once per colour ---- */
  const icons=new Map();
  function icon(i,col){ const k=i+"|"+col; if(icons.has(k)) return icons.get(k);
    const svg=items[i].querySelector("svg").outerHTML.replace(/currentColor/g,col).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" ');
    const im=new Image(); im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg); icons.set(k,im); return im; }

  /* ---- draw the current state of the whole menu into an offscreen canvas ---- */
  let dpr=1;
  function snapshot(){
    dpr=Math.min(2,devicePixelRatio||1);
    const fr=frame.getBoundingClientRect(), W=Math.round(fr.width), H=Math.round(fr.height);
    const c=document.createElement("canvas"); c.width=Math.round(W*dpr); c.height=Math.round(H*dpr);
    const x=c.getContext("2d"); x.setTransform(dpr,0,0,dpr,0,0);
    const cut=12, poly=(o,k)=>{ x.beginPath(); x.moveTo(o+k,o); x.lineTo(W-o,o); x.lineTo(W-o,H-o-k); x.lineTo(W-o-k,H-o); x.lineTo(o,H-o); x.lineTo(o,o+k); x.closePath(); };
    const gr=x.createLinearGradient(0,0,W,0); gr.addColorStop(0,"rgba(255,255,255,.45)"); gr.addColorStop(.5,"rgba(255,255,255,.16)"); gr.addColorStop(1,"rgba(255,255,255,.3)");
    poly(0,cut); x.fillStyle=gr; x.fill();
    poly(1,cut-.5); x.fillStyle="#141417"; x.fill();
    x.fillStyle="rgba(255,255,255,.07)"; for(let yy=3;yy<H;yy+=6) for(let xx=3;xx<W;xx+=6) x.fillRect(xx,yy,1,1);
    items.forEach((a,i)=>{
      const r=a.getBoundingClientRect(), L=r.left-fr.left, T=r.top-fr.top, cs=getComputedStyle(a), bcs=getComputedStyle(a,"::before");
      const bg=bcs.backgroundImage!=="none"?"#5c0bff":bcs.backgroundColor;
      if(bg&&bg!=="rgba(0, 0, 0, 0)"&&bg!=="transparent"){ const k=7; x.beginPath(); x.moveTo(L+k,T); x.lineTo(L+r.width,T); x.lineTo(L+r.width,T+r.height-k); x.lineTo(L+r.width-k,T+r.height); x.lineTo(L,T+r.height); x.lineTo(L,T+k); x.closePath(); x.fillStyle=bg; x.fill(); x.save(); x.clip(); x.fillStyle="rgba(255,255,255,.5)"; x.fillRect(L,T,r.width,2); x.fillStyle="rgba(0,0,0,.26)"; x.fillRect(L,T+r.height-4,r.width,4); x.restore(); }
      const cov=a.querySelector("img.iss-cov");
      if(cov){ const s=cov.getBoundingClientRect(); if(cov.complete&&cov.naturalWidth){ const nw=cov.naturalWidth, nh=cov.naturalHeight, sz=Math.min(nw,nh); x.drawImage(cov,(nw-sz)/2,(nh-sz)*.3,sz,sz,s.left-fr.left,s.top-fr.top,s.width,s.height); } }
      else { const s=a.querySelector("svg").getBoundingClientRect(), im=icon(i,cs.color);
      if(im.complete&&im.naturalWidth) x.drawImage(im,s.left-fr.left,s.top-fr.top,s.width,s.height); }
      const sp=a.querySelector("span"), sr=sp.getBoundingClientRect(), txt=sp.textContent.toUpperCase(), ls=parseFloat(cs.letterSpacing)||0;
      x.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; x.fillStyle=cs.color; x.textBaseline="middle";
      let cx=sr.left-fr.left; const cy=sr.top-fr.top+sr.height/2; for(const ch of txt){ x.fillText(ch,cx,cy); cx+=x.measureText(ch).width+ls; }
    });
    return {c,W,H};
  }
  /* mosaic: sample the snapshot down to one pixel per block, then scale up without smoothing */
  const small=document.createElement("canvas"), sg=small.getContext("2d");
  function mosaic(snap,bs){ const w=Math.max(1,Math.ceil(snap.W/bs)), h=Math.max(1,Math.ceil(snap.H/bs)); small.width=w; small.height=h; sg.imageSmoothingEnabled=true; sg.drawImage(snap.c,0,0,w,h); return {w,h}; }

  /* ---- one transition: regions of blocks with their own appear/clear times ---- */
  let job=null;
  function run(spec){
    if(RM.matches){ spec.done&&spec.done(); return; }
    if(job){ job.done&&job.done(); }
    const W=spec.snap.W, H=spec.snap.H; cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr);
    cv.style.width=W+"px"; cv.style.height=H+"px";
    const seed=[]; for(let i=0;i<4096;i++) seed.push(Math.random());
    job={...spec,seed,t0:performance.now(),last:-1}; requestAnimationFrame(tick);
  }
  function tick(now){
    if(!job) return; const j=job, n=Math.floor((now-j.t0)/STEP), N=Math.ceil(j.dur/STEP);
    if(n!==j.last){ j.last=n; const k=Math.min(1,n/N);
      g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,cv.width,cv.height); g.imageSmoothingEnabled=false;
      for(const reg of j.regions) drawRegion(j,reg,k);
      if(k>=1){ g.clearRect(0,0,cv.width,cv.height); job=null; j.done&&j.done(); return; }
    }
    requestAnimationFrame(tick);
  }
  /* mode "in": blocks appear coarse, refine, then clear to the live menu, top rows first.
     mode "out": the old state breaks into coarser blocks that drop out, bottom rows first. */
  function drawRegion(j,reg,k){
    const snap=reg.snap, bs=reg.mode==="in"?(k<.28?16:k<.5?8:k<.72?4:2):(k<.25?2:k<.5?4:k<.75?8:16);
    const m=mosaic(snap,bs), x0=Math.floor(reg.x/bs), x1=Math.ceil((reg.x+reg.w)/bs), y0=Math.floor(reg.y/bs), y1=Math.ceil((reg.y+reg.h)/bs), rows=Math.max(1,y1-y0);
    for(let by=y0;by<y1;by++) for(let bx=x0;bx<x1;bx++){
      const s=j.seed[((by*131+bx*17)>>>0)%4096], row=(by-y0)/rows;
      let on;
      let sharp=false;
      if(reg.mode==="in"){ const a=s*.35, r=.45+row*.3+s*.25; on=k>=a&&k<r; sharp=reg.hold&&k>=r; }
      else { const v=.15+(1-row)*.35+s*.5; on=k<v; }
      const px=bx*bs, py=by*bs, cw=Math.min(bs,snap.W-px), ch=Math.min(bs,snap.H-py); if(cw<=0||ch<=0) continue;
      const X=Math.round(px*dpr), Y=Math.round(py*dpr), CW=Math.ceil(cw*dpr), CH=Math.ceil(ch*dpr);
      /* while the live menu is hidden, a resolved block shows the sharp menu instead of a hole */
      if(sharp){ g.drawImage(snap.c,X,Y,CW,CH,X,Y,CW,CH); continue; }
      if(!on) continue;
      g.drawImage(small,bx,by,1,1,X,Y,CW,CH);
    }
  }

  /* ---- visibility: materialise when the cover scrolls away, break apart when it returns ---- */
  let wantShown=false;
  function show(on){
    const vis=nav.classList.contains("is-shown");
    if(on&&!vis){
      nav.classList.add("is-shown","is-resolving");
      const snap=snapshot(); run({snap,dur:840,regions:[{snap,mode:"in",hold:true,x:0,y:0,w:snap.W,h:snap.H}],done:()=>nav.classList.remove("is-resolving")});
    } else if(!on&&vis){
      const snap=snapshot(); nav.classList.add("is-resolving");
      run({snap,dur:560,regions:[{snap,mode:"out",x:0,y:0,w:snap.W,h:snap.H}],done:()=>{ nav.classList.remove("is-resolving"); if(!wantShown) nav.classList.remove("is-shown"); }});
    }
  }
  const cover=document.querySelector(".mast");
  if(cover&&IO) new IntersectionObserver(([e])=>{ wantShown=!e.isIntersecting&&e.boundingClientRect.top<0; show(wantShown); },{rootMargin:"-60px 0px 0px 0px"}).observe(cover);
  else { wantShown=true; show(true); }

  /* ---- current section: the old block breaks up while the new one resolves ---- */
  let cur=-1, lockTill=0; const passed=new Map();
  const rel=a=>{ const f=frame.getBoundingClientRect(), r=a.getBoundingClientRect(); return {x:r.left-f.left,y:r.top-f.top,w:r.width,h:r.height}; };
  function setCurrent(i){
    if(i===cur) return; const prev=cur;
    const live=nav.classList.contains("is-shown")&&!nav.classList.contains("is-resolving");
    const before=live?snapshot():null;
    cur=i; items.forEach(a=>a.removeAttribute("aria-current"));
    if(i>=0) routed[i].setAttribute("aria-current","true");
    nav.classList.toggle("is-deep",i>=1);
    if(!live){
      /* the selection changed while the menu is still materialising: keep resolving into the new state */
      if(job&&nav.classList.contains("is-resolving")&&job.regions[0].mode==="in"){ const fresh=snapshot(); job.snap=fresh; job.regions.forEach(r=>r.snap=fresh); }
      return;
    }
    const after=snapshot(), regions=[];
    if(prev>=0) regions.push({snap:before,mode:"out",...rel(routed[prev])});
    if(i>=0) regions.push({snap:after,mode:"in",...rel(routed[i])});
    run({snap:after,dur:700,regions});
  }
  function pick(){ if(performance.now()<lockTill) return; let best=-1; targets.forEach((t,i)=>{ if(t&&passed.get(t)) best=i; }); setCurrent(best); }
  if(IO){
    const io=new IntersectionObserver(es=>{ es.forEach(e=>passed.set(e.target,e.isIntersecting||e.boundingClientRect.top<0)); pick(); },{rootMargin:innerWidth>760?"-52% 0px -47% 0px":"-35% 0px -64% 0px"});
    targets.forEach(t=>t&&io.observe(t));
  }
  routed.forEach((a,i)=>a.addEventListener("click",()=>{ setCurrent(i); lockTill=performance.now()+1100; setTimeout(()=>{ lockTill=0; pick(); },1150); }));
  /* warm the icon cache so the first transition already has them */
  const cols=["rgba(236, 232, 255, 0.66)","rgb(7, 4, 26)","rgb(255, 255, 255)"]; items.forEach((a,i)=>{ if(a.querySelector("svg")) cols.forEach(c=>icon(i,c)); });
  pick();
}
HudNav(document.getElementById("secnav"));
(()=>{const b=document.querySelector(".hn-iss"),pop=document.getElementById("issPop");if(!b||!pop)return;
const set=o=>{pop.hidden=!o;b.setAttribute("aria-expanded",o)};
b.addEventListener("click",e=>{e.preventDefault();set(pop.hidden)});
pop.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
document.addEventListener("click",e=>{if(!pop.hidden&&!e.target.closest(".iss-pop,.hn-iss"))set(false)});
addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});})();
