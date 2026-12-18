/* strip: the head turns slowly, rests facing you, then turns again. Standard mode and reduced motion keep it still, facing front. */
(()=>{const el=document.querySelector(".hst2 .h2-hd");if(!el)return;const h=document.documentElement;
const STEP=260,REST=3800,N=24;let f=0,tm=0;
const show=i=>{el.style.backgroundPositionX=(-i*el.offsetWidth)+"px"};
const still=()=>h.classList.contains("mode-std")||h.classList.contains("rm");
function tick(){clearTimeout(tm);if(still()){f=0;show(0);tm=setTimeout(tick,1000);return}
  if(document.hidden){tm=setTimeout(tick,1000);return}
  f=(f+1)%N;show(f);tm=setTimeout(tick,f===0?REST:STEP)}
show(0);(window.__ritualDone||Promise.resolve()).then(()=>{tm=setTimeout(tick,REST)})})();
