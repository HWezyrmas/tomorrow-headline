/* connection ritual: first landing per session, Dial-up mode, skippable, never blocks loading */
(()=>{const h=document.documentElement;let seen=false;try{seen=sessionStorage.getItem("tth-connected")==="1"}catch(e){}
let res;window.__ritualDone=new Promise(r=>res=r);
if(seen||h.classList.contains("mode-std")||h.classList.contains("rm")){res();return}
try{sessionStorage.setItem("tth-connected","1")}catch(e){}
const o=document.createElement("div");o.className="rit";o.id="ritual";
o.innerHTML=`<div class="rit-in"><span class="sun-glow rit-sun" aria-hidden="true"><span class="sun"><i></i></span></span><p class="rit-name">The Tomorrow Headline</p>
<ol class="rit-log" role="status" aria-live="polite"></ol>
<div class="rit-bar" role="progressbar" aria-label="Connecting" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
<div class="rit-act"><button type="button" class="rit-skip">Skip</button><button type="button" class="rit-off">Always skip</button></div></div>`;
document.body.prepend(o);
const L=["Establishing connection...","Routing through the network...","Retrieving knowledge packets...","Assembling reading experience...","Connection established."],
 at=[0,320,640,960,1300],log=o.querySelector(".rit-log"),bar=o.querySelector(".rit-bar"),fill=bar.querySelector("i"),T=[];let gone=false;
tthTrack("connection_ritual_started");
const end=(how)=>{if(gone)return;gone=true;T.forEach(clearTimeout);o.classList.add("out");res();
 tthTrack(how==="done"?"connection_ritual_completed":"connection_ritual_skipped");setTimeout(()=>o.remove(),420)};
L.forEach((l,i)=>T.push(setTimeout(()=>{const li=document.createElement("li");li.textContent=l;if(i===L.length-1)li.className="ok";log.appendChild(li)},at[i])));
const t0=performance.now()+200,D=1100;const step=now=>{if(gone)return;const k=Math.max(0,Math.min(1,(now-t0)/D)),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
 fill.style.width=(e*100)+"%";bar.setAttribute("aria-valuenow",Math.round(e*100));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step);
T.push(setTimeout(()=>end("done"),1480));
o.querySelector(".rit-skip").onclick=e=>{e.stopPropagation();end("skip")};
o.querySelector(".rit-off").onclick=e=>{e.stopPropagation();window.tthSetMode?tthSetMode("standard"):(()=>{try{localStorage.setItem("tth-mode","standard")}catch(_){}})();end("skip")};
o.addEventListener("click",()=>end("skip"));addEventListener("keydown",function k(e){if(e.key==="Escape"){end("skip");removeEventListener("keydown",k)}});
setTimeout(()=>end("skip"),4000);})();
