/* time travel: a calm panel counts the months, then the page slides to the issue (older from the right, newer from the left) */
(()=>{const $=q=>document.querySelector(q),h=document.documentElement,pad=n=>String(n).padStart(2,"0");
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const cur={n:+h.dataset.issue,d:h.dataset.label},latest={n:+h.dataset.latest};
/* time travel: a calm 90s progress dialog before the slide. Older = going back in time, newer = forward to the future */
  const MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
  const ym=d=>{const [m,y]=d.split(" ");return +y*12+MON.indexOf(m)}, fmt=v=>MON[v%12].slice(0,3).toUpperCase()+" "+Math.floor(v/12);
  const chev=d=>`<svg viewBox="0 0 24 12" aria-hidden="true">${d>0?'<path d="M11 1 6 6l5 5M18 1l-5 5 5 5"/>':'<path d="M6 1l5 5-5 5M13 1l5 5-5 5"/>'}</svg>`;
  const BLOCKS=18;
  function timeTravel(a,b,dir){ return new Promise(res=>{
    document.querySelectorAll(".tt,.tt-dim").forEach(e=>e.remove());
    const back=dir>0, lab=back?"Going back in time":(b.n===latest.n?"Back to the latest":"Forward to the future");
    const v0=ym(a.d), v1=ym(b.d), N=Math.abs(v1-v0), sg=Math.sign(v1-v0);
    const dim=document.createElement("div"); dim.className="tt-dim"; document.body.appendChild(dim);
    const t=document.createElement("div"); t.className="tt "+(back?"tt-back":"tt-fwd"); t.setAttribute("role","status");
    t.innerHTML=`<span class="tt-dir">${back?chev(1):""}<span>${lab}</span>${back?"":chev(-1)}</span>
      <b class="tt-date">${fmt(v0)}</b>
      <span class="tt-line" aria-hidden="true"><i></i></span>
      <span class="tt-st">No. ${pad(b.n)}, ${b.d}</span>`;
    document.body.appendChild(t);
    const el=t.querySelector(".tt-date"), ln=t.querySelector(".tt-line i"), st=t.querySelector(".tt-st");
    if(reduce){ el.textContent=fmt(v1); ln.style.width="100%"; el.classList.add("set"); setTimeout(()=>{ t.remove(); dim.remove(); res(); },900); return; }
    const per=Math.max(170,Math.min(320,1500/N)), D=per*N+250, t0=performance.now()+350; /* a beat before the dial starts */
    let lastV=null;
    const tick=now=>{ const k=Math.max(0,Math.min(1,(now-t0)/D)), m=Math.min(N,Math.floor((now-t0)/per)), v=v0+sg*Math.max(0,m);
      if(v!==lastV){ el.textContent=fmt(v); lastV=v; if(now>t0){ el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); } }
      ln.style.width=(k*100)+"%";
      if(k<1) requestAnimationFrame(tick);
      else { el.textContent=fmt(v1); el.classList.add("set"); st.textContent=`Arrived at No. ${pad(b.n)}`;
        setTimeout(()=>{ t.classList.add("out"); dim.classList.add("out"); setTimeout(()=>{ res(); },120); setTimeout(()=>{ t.remove(); dim.remove(); },700); },520); } };
    requestAnimationFrame(tick);
  }); }

let busy=false;
document.addEventListener("click",e=>{const a=e.target.closest("a[data-issue]");if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
  const to={n:+a.dataset.issue,d:a.dataset.label};if(!to.n||!to.d||to.n===cur.n)return;
  e.preventDefault();if(busy)return;busy=true;
  const pop=$("#rdPop");if(pop&&!pop.hidden){pop.hidden=true;const b=$(".hn-rd");b&&b.setAttribute("aria-expanded","false")}
  timeTravel(cur,to,to.n<cur.n?1:-1).then(()=>{location.href=a.href});
});
addEventListener("pageshow",()=>{busy=false;document.querySelectorAll(".tt,.tt-dim").forEach(x=>x.remove())});
})();
