/* analytics consent: PostHog waits (cookieless "on_reject") until the visitor picks; the choice is remembered on the live site */
(function(){
  const cs=document.getElementById("cns"), chip=document.getElementById("cnsChip"); if(!cs) return;
  const LIVE=/(^|\.)hamzasein\.com$/.test(location.hostname), KEY="hsConsent";
  const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let state=null;
  try{ const j=JSON.parse(localStorage.getItem(KEY)||"null"); if(j&&(j.v==="yes"||j.v==="no")) state=j.v; }catch(e){}
  /* details toggle lives inside the panel, under the buttons */
  const main=cs.querySelector(".cns-main"), more=cs.querySelector(".cns-more");
  main.insertBefore(more, cs.querySelector(".cns-brk")); more.hidden=false; more.style.marginLeft="0";
  const setMore=()=>{ const o=cs.classList.contains("det"); more.textContent=o?"Hide details":"What's collected"; more.setAttribute("aria-expanded",o); };
  more.addEventListener("click",()=>{ cs.classList.toggle("det"); setMore(); }); setMore();
  const ph=()=>window.posthog&&window.posthog.__loaded?window.posthog:null;
  /* keep PostHog in step with the stored choice (e.g. if its own storage was cleared) */
  if(LIVE&&state){ let n=0; const t=setInterval(()=>{ const p=ph(); if(p||++n>40){ clearInterval(t);
    try{ if(p&&p.get_explicit_consent_status&&p.get_explicit_consent_status()==="pending"){ state==="yes"?p.opt_in_capturing():p.opt_out_capturing(); } }catch(e){} } },250); }
  function paintChip(){ chip.classList.toggle("off",state!=="yes"); chip.querySelector("span").textContent=state==="yes"?"DATA ON":"DATA OFF";
    cs.querySelectorAll(".cns-b button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.c===state))); }
  /* the tag rides the dock: visible only while the dock is up */
  const nav=document.getElementById("secnav");
  function syncChip(){ const up=state&&!cs.classList.contains("on")&&nav&&nav.classList.contains("is-shown")&&!nav.classList.contains("is-resolving"); chip.classList.toggle("vis",!!up); }
  if(nav) new MutationObserver(syncChip).observe(nav,{attributes:true,attributeFilter:["class"]});
  function open(det){ cs.hidden=false; cs.classList.remove("out"); cs.classList.toggle("det",!!det); setMore(); paintChip();
    void cs.offsetWidth; cs.classList.add("on"); syncChip(); }
  function close(){ if(RM){ cs.classList.remove("on"); cs.hidden=true; syncChip(); return; }
    cs.classList.add("out"); setTimeout(()=>{ cs.classList.remove("on","out"); cs.hidden=true; syncChip(); },360); }
  function choose(v){
    const was=state; state=v; paintChip();
    try{ localStorage.setItem(KEY,JSON.stringify({v,t:new Date().toISOString(),ver:1})); }catch(e){}
    const p=window.posthog;
    try{ if(p){ if(v==="yes"){ p.opt_in_capturing(); try{ p.startSessionRecording&&p.startSessionRecording(); }catch(e){} } else p.opt_out_capturing(); } }catch(e){}
    try{ window.track&&track(v==="yes"?"Consent: accepted":"Consent: declined",{changed:!!was}); }catch(e){}
    chip.hidden=false; close();
  }
  cs.querySelectorAll(".cns-b button").forEach(b=>b.addEventListener("click",()=>choose(b.dataset.c)));
  chip.addEventListener("click",()=>open(false));
  document.querySelectorAll("[data-consent]").forEach(a=>a.addEventListener("click",e=>{ e.preventDefault(); open(true); }));
  addEventListener("keydown",e=>{ if(e.key==="Escape"&&cs.classList.contains("on")&&state) close(); });
  if(state){ chip.hidden=false; paintChip(); syncChip(); return; }
  /* first visit: ask once the intro has landed */
  /* ask once per visit: moving between issues without answering doesn't bring it back */
  let asked=false; try{ asked=sessionStorage.getItem("hsConsentAsked")==="1"; }catch(e){}
  if(asked){ chip.hidden=false; paintChip(); syncChip(); }
  const ask=()=>{ if(asked) return; asked=true; try{ sessionStorage.setItem("hsConsentAsked","1"); }catch(e){} open(false); };
  (window.__heroDone||window.__ritualDone||Promise.resolve()).then(()=>setTimeout(ask,900));
})();
