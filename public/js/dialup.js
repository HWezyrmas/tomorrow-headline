/* dial-up image loading, with old-browser placeholders */
(()=>{document.documentElement.classList.add("js");if(document.documentElement.classList.contains("mode-std"))return;
const imgs=[...document.querySelectorAll(".mast-art,.lead-art img,.art figure img,.ac img")];
const name=im=>(im.getAttribute("src")||"").split("/").pop();
imgs.forEach(im=>{if(im.matches(".mast-art")&&document.documentElement.dataset.look==="paper")return;im.loading="eager";im.removeAttribute("loading");im.classList.add("dl");const big=im.matches(".mast-art,.lead-art img");
 const steps=big?18:10,dur=big?1.3:.9;im.style.setProperty("--steps",steps);im.style.setProperty("--dur",dur+"s");im._steps=steps;im._dur=dur;
 if(im.matches(".mast-art"))return;
 let w=im.closest(".lead-art,figure");
 if(!w){w=document.createElement("span");im.parentNode.insertBefore(w,im);w.appendChild(im)}
 w.classList.add("dlw");
 const ph=document.createElement("span");ph.className="dl-ph";ph.setAttribute("aria-hidden","true");
 ph.innerHTML='<span>[IMG] <b>'+name(im)+'</b></span><span class="bar"><i></i></span><span class="pc">Waiting...</span>';
 w.insertBefore(ph,w.firstChild);im._ph=ph;
 if(w.matches(".lead-art,figure")){const l=document.createElement("i");l.className="dl-line";l.style.setProperty("--steps",steps);l.style.setProperty("--dur",dur+"s");w.appendChild(l)}});
const run=im=>{const start=()=>{im.classList.add("go");const w=im.closest(".dlw");if(w)w.classList.add("go");
  const ph=im._ph,t0=performance.now(),D=im._dur*1000,N=im._steps;
  if(ph){const bar=ph.querySelector(".bar i"),pc=ph.querySelector(".pc");const tick=now=>{const k=Math.min(1,Math.floor((now-t0)/D*N)/N);bar.style.width=(k*100)+"%";pc.textContent="Loading "+Math.round(k*100)+"%";if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
  if(w)setTimeout(()=>w.classList.add("done"),D+120)};
 if(im._ph)im._ph.querySelector(".pc").textContent="Connecting...";
 if(im.complete)setTimeout(start,200);else im.addEventListener("load",()=>setTimeout(start,200),{once:true})};
if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion:reduce)").matches){imgs.forEach(im=>{im.classList.add("go");const w=im.closest(".dlw");if(w)w.classList.add("go","done")});return}
let q=0;const map=new Map();const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);const im=map.get(e.target);const d=(q++%4)*180;(window.__ritualDone||Promise.resolve()).then(()=>setTimeout(()=>run(im),d))}}),{threshold:.15});
imgs.forEach(im=>{const t=im.closest(".dlw")||im.parentElement;map.set(t,im);io.observe(t)});})();
