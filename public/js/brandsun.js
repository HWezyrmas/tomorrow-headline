/* brand sun: keeps rolling while the masthead is on screen, pauses when it isn't */
(()=>{const b=document.querySelector(".brand-sun"),m=document.querySelector(".mast");if(!b||!m||!("IntersectionObserver" in window))return;
new IntersectionObserver(([e])=>b.classList.toggle("paused",!e.isIntersecting)).observe(m)})();
