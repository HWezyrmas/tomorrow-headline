/* reading experience: reveal, companion (progress + chapters), settings, resume, glossary, saved thoughts, analytics */
(()=>{const h=document.documentElement,$=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const LS={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const rm=()=>h.classList.contains("rm"),calm=()=>!h.classList.contains("mode-std")&&!rm();
const rp=$("#rdPop"),live=$(".rp-live"),say=t=>{live.textContent="";setTimeout(()=>live.textContent=t,30)};
const issueNo=()=>{const m=($(".mast .meta b")||{}).textContent||"";return parseInt(m.replace(/\D/g,""))||0},issueTitle=()=>($(".lead h2")||{}).textContent||"";
/* ---------- settings ---------- */
const TS=[.9,1,1.12,1.25];
const paint=()=>{$$("#rpSet [data-look]").forEach(b=>b.setAttribute("aria-checked",b.dataset.look===h.dataset.look));
  $$("#rpSet [data-mode]").forEach(b=>b.setAttribute("aria-checked",b.dataset.mode===tthMode()));
  $(".st-tv").textContent=Math.round(parseFloat(getComputedStyle(h).getPropertyValue("--ts")||1)*100)+"%"};
window.tthSetMode=m=>{LS.set("tth-mode",m);h.classList.toggle("mode-std",m==="standard");if(m==="standard")$$(".rv").forEach(e=>e.classList.add("in"));paint();tthTrack("motion_preference_changed",{mode:m})};
$$("#rpSet [data-look]").forEach(b=>b.addEventListener("click",()=>{h.dataset.look=b.dataset.look;LS.set("tth-look",b.dataset.look);paint();tthTrack("reading_mode_changed",{look:b.dataset.look})}));
$$("#rpSet [data-mode]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.mode!==tthMode())tthSetMode(b.dataset.mode)}));
$$(".st-ts").forEach(b=>b.addEventListener("click",()=>{const cur=parseFloat(getComputedStyle(h).getPropertyValue("--ts"))||1;let i=TS.findIndex(v=>Math.abs(v-cur)<.01);if(i<0)i=1;
  i=Math.max(0,Math.min(TS.length-1,i+(+b.dataset.ts)));h.style.setProperty("--ts",TS[i]);LS.set("tth-ts",TS[i]);paint();queueUpd()}));
$(".st-reset").addEventListener("click",()=>{["tth-look","tth-ts","tth-mode"].forEach(LS.del);h.dataset.look="original";h.style.setProperty("--ts",1);h.classList.remove("mode-std");paint();say("Settings reset")});
paint();
/* ---------- reader panel in the dock: settings + saved thoughts ---------- */
const rdBtn=$(".hn-rd"),issBtn=$(".hn-iss"),issPop=$("#issPop"),tabs=$$(".rd-tabs [role=tab]");
const panes={set:$("#rpSet"),lib:$("#rpLib"),iss:$("#rpIss")};
const tab=k=>{tabs.forEach(t=>{const on=t.dataset.tab===k;t.setAttribute("aria-selected",on);t.tabIndex=on?0:-1;panes[t.dataset.tab].hidden=!on});if(k==="lib")drawLib()};
const close=()=>{rp.hidden=true;rdBtn.setAttribute("aria-expanded","false")};
const open=k=>{if(issPop&&!issPop.hidden){issPop.hidden=true;issBtn&&issBtn.setAttribute("aria-expanded","false")}rp.hidden=false;rdBtn.setAttribute("aria-expanded","true");tab(k||"set");queueUpd()};
rdBtn.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();rp.hidden?open("set"):close()});
issBtn&&issBtn.addEventListener("click",()=>close());
tabs.forEach(t=>{t.addEventListener("click",()=>tab(t.dataset.tab));t.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){const o=tabs[(tabs.indexOf(t)+1)%tabs.length];tab(o.dataset.tab);o.focus()}})});
$$(".ft-btn").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();open(b.dataset.open);(tabs.find(t=>t.dataset.tab===b.dataset.open)||rdBtn).focus()}));
rp.addEventListener("click",e=>{const a=e.target.closest("#rpIss a");if(a){close();return}e.stopPropagation()});
document.addEventListener("click",()=>close());
addEventListener("keydown",e=>{if(e.key==="Escape"){if(!rp.hidden){close();rdBtn.focus()}closeGl()}});
/* ---------- progressive reveal ---------- */
const groups=[[".lead .tags",".lead h2",".lead .dek",".lead .lead-art",".lead .by"],
  ["#signal .kick","#signal h2","#signal .prose p:first-of-type","#signal figure","#signal .prose > :not(.kick):not(h2):not(p:first-of-type)"],
  [".intl-n",".intl-s",".intl-q",".intl-go"]];
if(calm()&&"IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
    (window.__ritualDone||Promise.resolve()).then(()=>e.target._rv.forEach(x=>x.classList.add("in")))}),{threshold:0,rootMargin:"0px 0px -18% 0px"});
  /* threshold 0 + a margin: a long article can never be 20% on screen at once, which left it hidden */
  groups.forEach(g=>{const roots=g[0].startsWith(".intl")?$$(".intl"):[document.querySelector(g[1])?.closest("section")];
    roots.forEach(root=>{if(!root)return;const els=[];g.forEach((q,i)=>root.querySelectorAll(q.replace(/^(\.lead|#signal) /,"")).forEach(x=>{if(!x.classList.contains("rv")){x.classList.add("rv");x.style.setProperty("--d",(i*.12)+"s");els.push(x)}}));
      root._rv=els;io.observe(root)})});
  setTimeout(()=>$$(".rv").forEach(x=>{const r=x.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)x.classList.add("in")}),6000);
}
/* ---------- progress from the page's real sections (shown on the dock edge and in the reader panel) ---------- */
const secs=[["Lead story",$("#lead")],["The story",$("#signal")],["The offer price",$("#number")],["From my workbench",$("#build")]].filter(x=>x[1]);
const words=secs.reduce((n,[,el])=>n+(el.innerText.trim().split(/\s+/).length),0),mins=Math.max(1,Math.round(words/220));
const prog=$(".hn-prog");
const fired=new Set(),seenSec=new Set();let opened=false,raf=0,curI=0,saveT=0;
const upd=()=>{raf=0;const st=secs[0][1].getBoundingClientRect().top+scrollY,en=secs[secs.length-1][1].getBoundingClientRect().bottom+scrollY,vh=innerHeight;
  const p=Math.max(0,Math.min(1,(scrollY+vh-st)/(en-st))),pc=Math.round(p*100),on=scrollY+vh*.5>st;
  curI=0;secs.forEach(([,el],i)=>{if(el.getBoundingClientRect().top<vh*.45)curI=i});const cur=secs[curI][0];
  const done=pc>=99,left=Math.max(1,Math.ceil(mins*(1-p)));
  prog.querySelector("i").style.width=pc+"%";prog.classList.toggle("done",done);prog.setAttribute("aria-valuenow",pc);
  prog.setAttribute("aria-valuetext",done?"Issue complete":`${pc}%, ${cur}, about ${left} minute${left>1?"s":""} remaining (estimate)`);
  rp.querySelector(".rp-bar i").style.width=pc+"%";rp.querySelector(".rp-p").textContent=pc+"%";
  rp.querySelector(".rp-s").textContent=done?"Issue complete":cur;
  rp.querySelector(".rp-t").textContent=done?"":`About ${left} minute${left>1?"s":""} remaining`;
  rp.classList.toggle("done",done);
  if(on&&!opened){opened=true;tthTrack("article_opened",{minutes:mins})}
  if(on&&!seenSec.has(cur)){seenSec.add(cur);tthTrack("article_section_viewed",{section:cur})}
  [25,50,75].forEach(t=>{if(pc>=t&&!fired.has(t)){fired.add(t);tthTrack("reading_progress_"+t)}});
  if(done&&!fired.has(100)){fired.add(100);tthTrack("article_completed")}
  clearTimeout(saveT);saveT=setTimeout(()=>{if(done)LS.del("tth-resume");else if(curI>0)LS.set("tth-resume",JSON.stringify({v:1,issue:issueNo(),sec:secs[curI][1].id,name:cur,t:Date.now()}))},900)};
const queueUpd=()=>{if(!raf)raf=requestAnimationFrame(upd)};
addEventListener("scroll",queueUpd,{passive:true});addEventListener("resize",queueUpd);upd();
/* ---------- issue strip: arrows are real links; the middle opens the Issues tab ---------- */
(()=>{const mid=$(".is-mid");if(mid)mid.addEventListener("click",e=>{e.stopPropagation();rp.hidden?open("iss"):close()})})();
/* ---------- welcome back ---------- */
(()=>{let r=null;try{r=JSON.parse(LS.get("tth-resume","null"))}catch(e){}
  if(!r||r.v!==1||r.issue!==issueNo())return;const el=document.getElementById(r.sec);if(!el)return;
  const wb=$("#wb");wb.innerHTML=`<span><b>Welcome back.</b> You left off at ${r.name}.</span><button type="button" class="wb-go">Resume reading</button><button type="button" class="wb-x">Dismiss</button>`;wb.hidden=false;
  wb.querySelector(".wb-go").addEventListener("click",()=>{el.scrollIntoView({behavior:rm()?"auto":"smooth"});wb.hidden=true;tthTrack("reading_session_resumed",{section:r.name})});
  wb.querySelector(".wb-x").addEventListener("click",()=>{wb.hidden=true;LS.del("tth-resume")});})();
/* ---------- glossary ---------- */
function closeGl(except){$$(".gl[aria-expanded=true]").forEach(b=>{if(b===except)return;b.setAttribute("aria-expanded","false");document.getElementById(b.getAttribute("aria-controls")).hidden=true})}
$$(".gl").forEach(b=>{const pop=document.getElementById(b.getAttribute("aria-controls"));
  b.addEventListener("click",e=>{e.stopPropagation();const o=b.getAttribute("aria-expanded")==="true";closeGl(b);b.setAttribute("aria-expanded",String(!o));pop.hidden=o;
    if(!o){pop.style.left="0";const r=pop.getBoundingClientRect(),over=r.right-(innerWidth-12);if(over>0)pop.style.left=(-over)+"px";tthTrack("glossary_term_opened",{term:b.textContent})}});
  pop.querySelector(".gl-x").addEventListener("click",e=>{e.stopPropagation();closeGl();b.focus()});pop.addEventListener("click",e=>e.stopPropagation())});
document.addEventListener("click",()=>closeGl());
/* ---------- saved thoughts ---------- */
const KEY="tth-thoughts";
const load=()=>{try{const d=JSON.parse(LS.get(KEY,"null"));return d&&d.v===1?d.items:[]}catch(e){return[]}},store=it=>LS.set(KEY,JSON.stringify({v:1,items:it}));
const esc=t=>t.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const cnt=()=>{const n=load().length,c=$(".rp-cnt");c.hidden=!n;c.textContent=n};cnt();
function drawLib(){const it=load(),ul=$(".lib-ul");$(".lib-clear").hidden=!it.length;
  ul.innerHTML=it.length?it.slice().reverse().map(x=>`<li><q>${esc(x.text)}</q><span class="lib-m">No. ${String(x.issue).padStart(2,"0")} / ${esc(x.section)} / ${new Date(x.t).toLocaleDateString(undefined,{day:"numeric",month:"short"})}</span><span class="lib-a"><a href="#${esc(x.anchor)}">Go to section</a><button type="button" data-id="${x.id}">Remove</button></span></li>`).join(""):`<li class="lib-empty">Nothing saved yet.</li>`}
const add=(text,kind)=>{const it=load(),sec=secs[curI];it.push({id:Date.now().toString(36),text:text.slice(0,400),issue:issueNo(),title:issueTitle(),section:sec[0],anchor:sec[1].id,t:Date.now()});store(it);cnt();
  tthTrack("thought_bookmarked",{kind});say("Saved to your thoughts");flash()};
const flash=()=>{const b=$(".hn-rd");b.classList.remove("ping");void b.offsetWidth;b.classList.add("ping")};
$(".lib-ul").addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("button[data-id]");if(b){store(load().filter(x=>x.id!==b.dataset.id));cnt();drawLib();tthTrack("thought_bookmark_removed");say("Removed")}
  if(e.target.closest("a"))close()});
$(".lib-clear").addEventListener("click",()=>{store([]);cnt();drawLib();tthTrack("thought_bookmark_removed",{all:true});say("All saved thoughts removed")});
$(".lib-sec").addEventListener("click",()=>{const el=secs[curI][1],h2=el.querySelector("h2,h3,.kick");add(`${secs[curI][0]}: ${(h2&&h2.textContent.trim())||issueTitle()}`,"section");drawLib()});
const sv=$(".sv"),OK=".prose,.lead .dek,.lead h2,.so-why p,.intl,.quote,.cbox,.number p";let sel="";
document.addEventListener("selectionchange",()=>{clearTimeout(sv._t);sv._t=setTimeout(()=>{const s=getSelection();const t=s&&s.toString().trim().replace(/\s+/g," ");
  if(!t||t.length<8||!s.rangeCount){sv.hidden=true;return}const r=s.getRangeAt(0),n=r.commonAncestorContainer,el=n.nodeType===1?n:n.parentElement;
  if(!el||!el.closest(OK)||el.closest(".gl-pop")){sv.hidden=true;return}sel=t;const rc=r.getBoundingClientRect();sv.hidden=false;
  const w=sv.offsetWidth;sv.style.left=Math.max(10,Math.min(innerWidth-w-10,rc.left+rc.width/2-w/2))+"px";sv.style.top=Math.min(innerHeight-60,rc.bottom+12)+"px"},220)});
sv.addEventListener("mousedown",e=>e.preventDefault());
sv.addEventListener("click",()=>{if(sel){add(sel,"text");sv.hidden=true;try{getSelection().removeAllRanges()}catch(e){}}});
addEventListener("scroll",()=>{if(!sv.hidden){const s=getSelection();if(s&&s.rangeCount){const rc=s.getRangeAt(0).getBoundingClientRect();sv.style.top=Math.min(innerHeight-60,rc.bottom+12)+"px"}}},{passive:true});
})();
