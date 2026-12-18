/* strip: the head turns slowly, rests facing you, then turns again; the icon window shuffles in short bursts
   with the intro's reel swap (top and bottom halves slide past each other). Standard mode and reduced motion keep both still. */
(()=>{const el=document.querySelector(".hst2 .h2-hd");if(!el)return;const h=document.documentElement;
const still=()=>h.classList.contains("mode-std")||h.classList.contains("rm");
// head
const STEP=260,REST=3800,N=24;let f=0,tm=0;
const show=i=>{el.style.backgroundPositionX=(-i*el.offsetWidth)+"px"};
function tick(){clearTimeout(tm);if(still()){f=0;show(0);tm=setTimeout(tick,1000);return}
  if(document.hidden){tm=setTimeout(tick,1000);return}
  f=(f+1)%N;show(f);tm=setTimeout(tick,f===0?REST:STEP)}
// icon reel
const sl=document.querySelector(".hst2 .h2-sl"),IC=36,SZ=20;
const [tP,tN]=sl?[...sl.querySelectorAll(".h2-t i")]:[],[bP,bN]=sl?[...sl.querySelectorAll(".h2-b i")]:[];
let cur=0,prev=0,dir=1,ts=-1,burst=0,tm2=0;
const pos=(e,k)=>e.style.backgroundPositionX=(-k*SZ)+"px";
const eIO=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,cl=x=>Math.max(0,Math.min(1,x)),DUR=170;
function paint(now){const t=now-ts,qt=eIO(cl(t/DUR)),qb=eIO(cl((t-DUR*.35)/DUR)),d=10;
  tP.style.transform=`translateY(${qt*d*dir}px)`;tN.style.transform=`translateY(${(qt-1)*d*dir}px)`;
  bP.style.transform=`translateY(${-qb*d*dir}px)`;bN.style.transform=`translateY(${(1-qb)*d*dir}px)`;
  if(qb<1)requestAnimationFrame(paint)}
function swap(){prev=cur;let k;do{k=Math.floor(Math.random()*IC)}while(k===cur);cur=k;dir=Math.random()<.5?1:-1;
  pos(tP,prev);pos(bP,prev);pos(tN,cur);pos(bN,cur);ts=performance.now();requestAnimationFrame(paint)}
function shuffle(){clearTimeout(tm2);if(still()||document.hidden){tm2=setTimeout(shuffle,1000);return}
  swap();burst++;if(burst<3)tm2=setTimeout(shuffle,200);else{burst=0;tm2=setTimeout(shuffle,2600+Math.random()*900)}}
if(sl){[tP,bP].forEach(e=>pos(e,0));[tN,bN].forEach(e=>{pos(e,0);e.style.transform="translateY(-100px)"})}
show(0);(window.__heroDone||window.__ritualDone||Promise.resolve()).then(()=>{tm=setTimeout(tick,2400);if(sl)tm2=setTimeout(shuffle,900)})})();
