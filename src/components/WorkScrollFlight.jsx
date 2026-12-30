import React, { useLayoutEffect, useRef } from "react";

const clamp = n => Math.max(0, Math.min(1,n));
const smooth = n => {const t=clamp(n);return t*t*(3-2*t);};
const dolly = n => {const t=clamp(n);return t*t*t*(t*(6*t-15)+10);};

/** The destination is a real live page on a camera plane. Native scrollTop
 * is the only driver; the click automatically scrolls the temporary track. */
export default function WorkScrollFlight({flight, homeLayout, onComplete, children}) {
  const scroller = useRef(null);
  const plane = useRef(null);
  const aperture = useRef(null);
  useLayoutEffect(() => {
    if (!flight) return;
    const track = scroller.current, surface = plane.current, opening = aperture.current, home = homeLayout.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const duration = 2050;
    let frame = 0, done = false, begin = null, manualUntil = 0;
    const nav = document.querySelector(".nav-shell");
    const bodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("work-flying");
    track.style.setProperty("--flight-nav-height", (nav?.offsetHeight || 0)+"px");
    track.scrollTop = 0;
    function draw() {
      const max = Math.max(1, track.scrollHeight-track.clientHeight);
      const p = clamp(track.scrollTop/max);
      const w = track.clientWidth, h = track.clientHeight;
      // Straight-on dolly: the camera aims at the actual button, moves
      // forward along its optical axis, and passes into the destination.
      const approach = dolly(p/.82);
      const aim = smooth(p/.56);
      const zoom = Math.exp(Math.log(4.6)*approach);
      const cx = flight.x+(w/2-flight.x)*aim;
      const cy = flight.y+(h/2-flight.y)*aim;
      if(home) {
        home.style.transformOrigin = `${flight.layoutX}px ${flight.layoutY}px`;
        home.style.transform = `translate3d(${cx-flight.x}px,${cy-flight.y}px,0) perspective(1200px) translateZ(${1200*(1-1/zoom)}px)`;
        home.style.opacity = String(1-smooth((p-.58)/.25));
      }
      // The opening stays attached to the focused button. Its edges expand
      // into the frame rather than displaying a rotating miniature page.
      const expansion = dolly((p-.22)/.55);
      const halfW = flight.width*zoom/2;
      const halfH = flight.height*zoom/2;
      const left = Math.max(0,(cx-halfW)*(1-expansion));
      const right = Math.max(0,(w-cx-halfW)*(1-expansion));
      const top = Math.max(0,(cy-halfH)*(1-expansion));
      const bottom = Math.max(0,(h-cy-halfH)*(1-expansion));
      opening.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round ${Math.max(0,18*(1-expansion))}px)`;
      opening.style.opacity = String(smooth((p-.15)/.17));
      opening.style.setProperty("--flight-back", String(1-smooth((p-.78)/.22)));
      // The real destination uses one subtle forward camera move and settles
      // at its exact normal viewport position, with no tilt or overshoot.
      const arrive = dolly((p-.20)/.80);
      surface.style.transform = `perspective(1400px) translateZ(${-140*(1-arrive)}px)`;
      if(p >= .999 && !done) finish();
    }
    function finish() {
      if(done)return;
      done=true;
      onComplete();
    }
    function tick(now) {
      if(done)return;
      if(begin===null)begin=now;
      const max=track.scrollHeight-track.clientHeight;
      // Scrolling forward can speed up the transition; reverse input
      // scrubs backward before the automatic camera resumes.
      if(now >= manualUntil) {
        const target = clamp((now-begin)/duration)*max;
        track.scrollTop = Math.max(track.scrollTop,target);
      } else begin=now-duration*(track.scrollTop/Math.max(1,max));
      draw();
      if(!done)frame=requestAnimationFrame(tick);
    }
    function manual(){manualUntil=performance.now()+180;}
    function key(e){if(e.key==="Escape"){e.preventDefault();finish();}}
    function reduce(e){if(e.matches)finish();}
    track.addEventListener("scroll",draw,{passive:true});
    track.addEventListener("wheel",manual,{passive:true});
    track.addEventListener("touchmove",manual,{passive:true});
    window.addEventListener("keydown",key);
    media.addEventListener("change",reduce);
    draw();
    if(media.matches)finish();else frame=requestAnimationFrame(tick);
    return ()=>{
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll",draw);
      track.removeEventListener("wheel",manual);
      track.removeEventListener("touchmove",manual);
      window.removeEventListener("keydown",key);
      media.removeEventListener("change",reduce);
      document.body.style.overflow=bodyOverflow;
      document.documentElement.classList.remove("work-flying");
      if(home){home.style.removeProperty("transform");home.style.removeProperty("transform-origin");home.style.removeProperty("opacity");}
      surface.style.removeProperty("transform");
      opening.style.removeProperty("clip-path");opening.style.removeProperty("opacity");opening.style.removeProperty("--flight-back");
      track.style.removeProperty("--flight-nav-height");
    };
  },[flight,homeLayout,onComplete]);
  return <div ref={scroller} className={flight ? "work-flight-scroller" : "work-flight-rest"}>
    <div className="work-flight-track"><div className="work-flight-viewport">
      <div className="work-flight-aperture" ref={aperture}><div className="work-flight-plane" ref={plane} inert={!!flight}>{children}</div></div>
    </div></div>
  </div>;
}
