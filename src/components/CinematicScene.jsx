import React, { useEffect, useRef } from "react";
import FractalGlass from "./FractalGlass";
import watchScrollScene from "./watchScrollScene";

const clamp = n => Math.max(0, Math.min(1, n));
const ease = n => { const t=clamp(n); return t*t*(3-2*t); };

/** A real scroll-scrubbed, sticky title stage. No scroll interception, no
 * layout changes while scrolling, and normal static flow for reduced motion. */
export default function CinematicScene({children, variant="home"}) {
  const track=useRef(null);
  const stage=useRef(null);
  useEffect(()=>{
    const el=track.current, panel=stage.current;
    let last="";
    return watchScrollScene(el, panel, ({rect, viewport:vh, pin, travel}) => {
      const p=clamp((pin-rect.top)/travel);
      const approach=ease((vh-rect.top)/Math.max(1,vh-pin));
      const arrive=ease(p/.43);
      const exit=ease((p-.70)/.30);
      const values=[
        (.55+.45*approach).toFixed(3),
        (.75+.15*approach+.10*arrive-.045*exit).toFixed(3),
        ((1-approach)*75+(1-arrive)*20-24*exit).toFixed(1)+"px",
        ((1-approach)*10+(1-arrive)*4).toFixed(2)+"deg",
        (.18+.82*arrive).toFixed(3),
        p.toFixed(3)
      ];
      const key=values.join(";");
      if(key===last)return;
      last=key;
      ["--scene-opacity","--scene-scale","--scene-y","--scene-tilt","--scene-horizon","--scene-progress"].forEach((name,i)=>panel.style.setProperty(name,values[i]));
    });
  },[]);
  return <div ref={track} className={`cinematic-track cinematic-${variant}`}>
    <div ref={stage} className="cinematic-stage">
      <div className="cinematic-grid" aria-hidden="true"/>
      <FractalGlass />
      <div className="cinematic-content">{children}</div>
      <div className="cinematic-horizon" aria-hidden="true"/>
      <div className="cinematic-timeline" aria-hidden="true"><i/></div>
    </div>
  </div>;
}
