import { useEffect } from "react";

const clamp=n=>Math.max(0,Math.min(1,n));
const smooth=n=>{const t=clamp(n);return t*t*(3-2*t);};

/** A single passive scroll subscription for non-pinned headings, with stable
 * layout coordinates so a transformed title cannot feed back on its progress. */
export default function useTitleScrollZoom(enabled, isWork, filter) {
  useEffect(()=>{
    if(!enabled)return;
    const root=document.querySelector(".portfolio-stage");
    if(!root)return;
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    // Work-page project titles, captions and sticky gallery labels remain
    // static; the four primary sections have their own single camera scene.
    const headings=[...root.querySelectorAll(isWork?"#work-title":"h1,h2,h3")].filter(el=>!el.closest(".cinematic-stage,.repo-scroll-stage,dialog,.floating-panel"));
    let frame=0, dirty=true, geometry=[], disposed=false;
    const previous=new Map();
    const absoluteY=el=>{let y=0;for(let n=el;n;n=n.offsetParent)y+=n.offsetTop;return y;};
    function update(){
      frame=0;
      const vh=window.innerHeight, scroll=window.scrollY;
      if(dirty){geometry=headings.map(el=>({el,y:absoluteY(el),h:el.offsetHeight}));dirty=false;}
      for(const {el,y,h} of geometry){
        const top=y-scroll;
        const sticky=el.classList.contains("intro-name")&&window.innerWidth>800;
        const enter=sticky?1:smooth((vh*.98-top)/(vh*.44));
        const leave=sticky?smooth(scroll/(vh*2.2))*.32:smooth((vh*.16-top-h)/(vh*.27));
        const depth=media.matches?0:Math.max(1-enter,leave*.72)*(isWork?.45:1);
        const value=depth.toFixed(3);
        if(previous.get(el)===value)continue;
        previous.set(el,value);
        el.style.setProperty("--title-depth",value);
      }
    }
    function schedule(){if(!disposed&&!frame)frame=requestAnimationFrame(update);}
    function invalidate(){dirty=true;schedule();}
    headings.forEach(el=>el.classList.add("scroll-zoom-title"));
    const resize=typeof ResizeObserver==="function"?new ResizeObserver(invalidate):null;
    resize?.observe(root);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",invalidate);
    media.addEventListener("change",schedule);
    document.fonts?.ready.then(invalidate);
    schedule();
    return ()=>{
      disposed=true;cancelAnimationFrame(frame);resize?.disconnect();
      window.removeEventListener("scroll",schedule);window.removeEventListener("resize",invalidate);
      media.removeEventListener("change",schedule);
      headings.forEach(el=>{el.classList.remove("scroll-zoom-title");el.style.removeProperty("--title-depth");});
    };
  },[enabled,isWork,filter]);
}
