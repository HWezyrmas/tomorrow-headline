/* issue strip: the same pixel-mosaic resolve as the dock, when the dock appears or leaves and when the issue changes */
(()=>{const nav=document.getElementById("secnav"),st=nav&&nav.querySelector(".is-strip");if(!st)return;
const cv=st.querySelector(".is-fx"),g=cv.getContext("2d"),RM=matchMedia("(prefers-reduced-motion: reduce)"),STEP=70;let dpr=1;
function snap(){dpr=Math.min(2,devicePixelRatio||1);const r=st.getBoundingClientRect(),W=Math.round(r.width),H=Math.round(r.height);
  const c=document.createElement("canvas");c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);const x=c.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);
  const k=8,poly=o=>{x.beginPath();x.moveTo(o+k,o);x.lineTo(W-o,o);x.lineTo(W-o,H-o-k);x.lineTo(W-o-k,H-o);x.lineTo(o,H-o);x.lineTo(o,o+k);x.closePath()};
  poly(0);x.fillStyle="#08051a";x.fill();x.strokeStyle="rgba(60,255,208,.45)";x.lineWidth=1;poly(.5);x.stroke();
  [...st.children].forEach(el=>{if(el===cv)return;const e=el.getBoundingClientRect(),L=e.left-r.left,T=e.top-r.top,cs=getComputedStyle(el);
    if(el.classList.contains("is-mid")){x.fillStyle="rgba(233,228,255,.14)";x.fillRect(L,T+4,1,e.height-8);x.fillRect(L+e.width-1,T+4,1,e.height-8);
      const parts=[...el.children].map(c=>({t:c.textContent.toUpperCase(),col:getComputedStyle(c).color}));const ls=parseFloat(cs.letterSpacing)||0;x.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;x.textBaseline="middle";
      const wid=t=>[...t].reduce((a,ch)=>a+x.measureText(ch).width+ls,0),gap=10,tot=parts.reduce((a,p)=>a+wid(p.t),0)+gap*(parts.length-1);let cx=L+(e.width-tot)/2;
      parts.forEach(p=>{x.fillStyle=p.col;for(const ch of p.t){x.fillText(ch,cx,T+e.height/2);cx+=x.measureText(ch).width+ls}cx+=gap})}
    else{const sv=el.querySelector("svg").getBoundingClientRect(),cx=sv.left-r.left,cy=sv.top-r.top,sz=sv.width/24;x.strokeStyle=cs.color;x.lineWidth=2.2*sz;x.lineCap="square";x.beginPath();
      if(el.classList.contains("is-new")){x.moveTo(cx+15*sz,cy+5*sz);x.lineTo(cx+8*sz,cy+12*sz);x.lineTo(cx+15*sz,cy+19*sz)}else{x.moveTo(cx+9*sz,cy+5*sz);x.lineTo(cx+16*sz,cy+12*sz);x.lineTo(cx+9*sz,cy+19*sz)}x.stroke()}});
  return{c,W,H}}
const sm=document.createElement("canvas"),sg=sm.getContext("2d");
let job=null;
function run(spec){if(RM.matches){spec.done&&spec.done();return}if(job&&job.done)job.done();cv.width=Math.round(spec.snap.W*dpr);cv.height=Math.round(spec.snap.H*dpr);cv.style.width=spec.snap.W+"px";cv.style.height=spec.snap.H+"px";
  const seed=[];for(let i=0;i<1024;i++)seed.push(Math.random());job={...spec,seed,t0:performance.now(),last:-1};requestAnimationFrame(tick)}
function tick(now){if(!job)return;const j=job,n=Math.floor((now-j.t0)/STEP),N=Math.ceil(j.dur/STEP);
  if(n!==j.last){j.last=n;const k=Math.min(1,n/N);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.imageSmoothingEnabled=false;j.regions.forEach(r=>draw(j,r,k));
    if(k>=1){g.clearRect(0,0,cv.width,cv.height);job=null;j.done&&j.done();return}}requestAnimationFrame(tick)}
function draw(j,reg,k){const S=reg.snap,bs=reg.mode==="in"?(k<.28?16:k<.5?8:k<.72?4:2):(k<.25?2:k<.5?4:k<.75?8:16);
  const w=Math.max(1,Math.ceil(S.W/bs)),h=Math.max(1,Math.ceil(S.H/bs));sm.width=w;sm.height=h;sg.imageSmoothingEnabled=true;sg.drawImage(S.c,0,0,w,h);
  const x0=Math.floor(reg.x/bs),x1=Math.ceil((reg.x+reg.w)/bs),y0=0,y1=h,rows=Math.max(1,y1-y0);
  for(let by=y0;by<y1;by++)for(let bx=x0;bx<x1;bx++){const s=j.seed[((by*131+bx*17)>>>0)%1024],row=(by-y0)/rows;let on,sharp=false;
    if(reg.mode==="in"){const a=s*.35,rr=.45+row*.3+s*.25;on=k>=a&&k<rr;sharp=reg.hold&&k>=rr}else{on=k<.15+(1-row)*.35+s*.5}
    const px=bx*bs,py=by*bs,cw=Math.min(bs,S.W-px),ch=Math.min(bs,S.H-py);if(cw<=0||ch<=0)continue;
    const X=Math.round(px*dpr),Y=Math.round(py*dpr),CW=Math.ceil(cw*dpr),CH=Math.ceil(ch*dpr);
    if(sharp){g.drawImage(S.c,X,Y,CW,CH,X,Y,CW,CH);continue}if(on)g.drawImage(sm,bx,by,1,1,X,Y,CW,CH)}}
/* follow the dock: in when it materialises, out when it breaks apart */
let was=nav.classList.contains("is-shown"),res=false;
new MutationObserver(()=>{const shown=nav.classList.contains("is-shown"),resolving=nav.classList.contains("is-resolving");
  if(resolving&&!res){if(!was&&shown){st.classList.add("fx-hide");const S=snap();run({snap:S,dur:840,regions:[{snap:S,mode:"in",hold:true,x:0,w:S.W}],done:()=>st.classList.remove("fx-hide")})}
    else if(was){const S=snap();st.classList.add("fx-hide");run({snap:S,dur:560,regions:[{snap:S,mode:"out",x:0,w:S.W}],done:()=>{}})}}
  if(!resolving&&res&&shown)st.classList.remove("fx-hide");
  res=resolving;was=shown}).observe(nav,{attributes:true,attributeFilter:["class"]});
/* issue changes: the middle breaks up and the new issue resolves */
const mid=st.querySelector(".is-mid");let before=null;
const pre=()=>{if(nav.classList.contains("is-shown")&&!nav.classList.contains("is-resolving"))before=snap()};
document.addEventListener("click",e=>{if(e.target.closest('a[href^="?issue="]'))pre()},true);
new MutationObserver(()=>{if(!before)return;const b=before;before=null;requestAnimationFrame(()=>{const a=snap(),r=st.getBoundingClientRect(),m=mid.getBoundingClientRect(),reg={x:m.left-r.left,w:m.width};
  run({snap:a,dur:700,regions:[{snap:b,mode:"out",...reg},{snap:a,mode:"in",...reg}]})})}).observe(mid,{childList:true,subtree:true,characterData:true});
})();
