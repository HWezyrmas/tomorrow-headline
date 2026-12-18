/* masthead headline: the closing lockup of the title sequence, played once the page is ready.
   It steps at 24 frames a second, like film, rather than the screen's own rate.
   Standard mode and reduced motion get the finished lockup with no movement. */
(()=>{const h=document.documentElement,H=document.querySelector(".tth-h");if(!H)return;
const mark=H.querySelector(".tt-mark"),L=[...H.querySelectorAll(".tt-l")],by=H.querySelector(".tt-by"),rings=[...H.querySelectorAll(".tt-ring")],bars=[...H.querySelectorAll(".tt-fx b")];
const NAME=by.textContent.trim(),GL="•×+#/4370";
// the motto types in with a glitch character leading, a few letters per frame
const TYPE=[];for(let i=1,k=0;i<=NAME.length;i+=3,k++){const s=NAME.slice(0,i);TYPE.push([k*40,i<NAME.length?s+GL[k%GL.length]:s])}TYPE.push([TYPE.length*40,NAME]);
// the motto spans exactly the width of TOMORROW: letter spacing measured to fit, a matching indent keeps it centred
function fit(){const w=H.querySelector(".tt-2").getBoundingClientRect().width,keep=by.textContent;by.style.letterSpacing="0px";by.style.paddingLeft="0px";by.textContent=NAME;
  const nat=by.getBoundingClientRect().width,ls=Math.max(1,(w-nat)/(NAME.length-1));by.textContent=keep;H.style.setProperty("--tt-ls",ls+"px");by.style.letterSpacing="";by.style.paddingLeft=""}
const BARS=[[.22,.28,1.5,260,400],[-.05,.1,1.1,280,420],[.02,.05,.8,320,460],[.12,.06,1.7,350,480],[-.12,.04,.9,380,500],[.3,.03,2.2,420,520]];
const LINES=[420,560,700],T_BY=1250,T_MINT=1760,END=2000;
const cl=(x)=>Math.max(0,Math.min(1,x)),lerp=(a,b,p)=>a+(b-a)*p,eOut=p=>1-Math.pow(1-p,3),eIO=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const eBack=p=>{const c=1.5;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
const STAGES=[["tt-a",620],["tt-b",1120],["tt-c",1260],["tt-d",1440],["tt-e",1760]],CHROME_END=2300;
const done=()=>{try{window.__heroResolve&&window.__heroResolve()}catch(e){}};
const finish=()=>{h.classList.add("tt-hl");[mark,by,...L].forEach(e=>e.removeAttribute("style"));by.textContent=NAME;rings.forEach(r=>r.removeAttribute("style"));bars.forEach(b=>b.removeAttribute("style"))};
addEventListener("resize",()=>requestAnimationFrame(fit));document.fonts.ready.then(fit);
if(!h.classList.contains("tt-go")){by.textContent=NAME;done();return}
by.textContent="";
const run=()=>{fit();if(!h.classList.contains("tt-go")){finish();return}
  const hb=H.getBoundingClientRect(),mb=mark.getBoundingClientRect(),cx=hb.width*.5,cy=hb.height*.46,
    mx=mb.left-hb.left+mb.width/2,my=mb.top-hb.top+mb.height/2,dx=cx-mx,dy=cy-my,big=Math.max(innerWidth,innerHeight);
  [mark,by,...L].forEach(e=>e.style.visibility="visible");L.forEach(e=>e.style.clipPath="inset(-10% 50% -10% 50%)");
  try{tthTrack("masthead_headline_played")}catch(e){}
  // the rest of the masthead arrives around the headline, one piece at a time
  STAGES.forEach(([c,at])=>setTimeout(()=>h.classList.add(c),at));
  setTimeout(()=>{h.classList.remove("tt-go",...STAGES.map(s=>s[0]));done()},CHROME_END);
  const t0=performance.now();
  const FR=1000/24;let last=-1;
  (function f(now){const t=Math.floor((now-t0)/FR)*FR;if(t===last){requestAnimationFrame(f);return}last=t;
    // the star: punches in at the centre of the lockup, then settles into its place above THE
    const pop=lerp(1.5,1,eBack(cl(t/170))),mv=eIO(cl((t-380)/220)),mint=t>=T_MINT;
    mark.style.transform=`translate(${dx*(1-mv)}px,${dy*(1-mv)}px) scale(${mint?lerp(1.25,1,eOut(cl((t-T_MINT)/200))):pop})`;
    mark.style.fill=mint?"":"var(--on)";
    // rings burst from where the star first lands
    rings.forEach((r,k)=>{const p=cl((t-k*55)/320);if(p<=0||p>=1){r.style.opacity=0;return}
      r.style.left=cx+"px";r.style.top=cy+"px";r.style.transform=`scale(${(0.3+eOut(p)*big/180)})`;r.style.borderWidth=(((1-p)*14+1.5)/(0.3+eOut(p)*big/180))+"px";r.style.opacity=1-p});
    // smash bars, in four hard steps each
    bars.forEach((b,i)=>{const [y,hh,w,a,z]=BARS[i],on=t>=a&&t<z;b.style.display=on?"block":"none";if(!on)return;const p=Math.floor(cl((t-a)/(z-a))*4)/4,W=hb.width*1.6;
      b.style.left=(cx+(p*.6-.5)*w*W*.5)+"px";b.style.top=(cy+y*hb.height*.6)+"px";b.style.width=(w*W*.35*(1-p*.4))+"px";b.style.height=Math.max(3,hh*hb.height*.22)+"px"});
    // the three lines open from their centre, tracking settles
    L.forEach((e,i)=>{const p=eOut(cl((t-LINES[i])/240)),x=50*(1-p);e.style.clipPath=`inset(-10% ${x}% -10% ${x}%)`;e.style.letterSpacing=lerp(.14,.025,eOut(cl((t-LINES[i])/700)))+"em"});
    // the name glitch-types in
    let s="";for(const [tt,v] of TYPE)if(t>=T_BY+tt)s=v;if(by.textContent!==s)by.textContent=s;
    if(t<END)requestAnimationFrame(f);else finish()})(t0)};
(window.__ritualDone||Promise.resolve()).then(()=>document.fonts.ready).then(()=>requestAnimationFrame(run));
})();
