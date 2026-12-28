import React, { createContext, useContext, useEffect, useRef, useState } from "react";

export const HeadingMotionContext = createContext(true);
const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&+<>/{}";
const isLetter = char => /[A-Za-z0-9]/.test(char);
const clamp = n => Math.max(0, Math.min(1,n));

/* Preserve the original text in normal flow for stable geometry and assistive
   technology. Only the aria-hidden overlay changes; no DOM text mutation. */
function decodeChildren(children, progress, tick, total, cursor) {
  return React.Children.map(children, child => {
    if (typeof child === "string" || typeof child === "number") {
      return String(child).split(/(\s+)/).map((word, index) => {
        if (!word || /^\s+$/.test(word)) return word;
        let hasScramble=false;
        const display = Array.from(word).map(char=>{
          if(!isLetter(char)) return char;
          const position=cursor.n++;
          const resolved = progress >= .11 + .89 * ((position+1)/Math.max(total,1));
          if (resolved) return char;
          hasScramble=true;
          return glyphs[(position*17+tick*11+position*tick*3)%glyphs.length];
        }).join("");
        if (!hasScramble) return <React.Fragment key={index}>{word}</React.Fragment>;
        return <b className="decode-word" key={index}><b className="decode-original">{word}</b><b className="decode-overlay" aria-hidden="true">{display}</b></b>;
      });
    }
    if (React.isValidElement(child) && child.props.children)
      return React.cloneElement(child, {}, decodeChildren(child.props.children,progress,tick,total,cursor));
    return child;
  });
}
function countLetters(children) {
  return React.Children.toArray(children).reduce((count,child)=>{
    if(typeof child==="string" || typeof child==="number") return count+Array.from(String(child)).filter(isLetter).length;
    return count+(React.isValidElement(child)&&child.props.children?countLetters(child.props.children):0);
  },0);
}

export default function AnimatedHeading({ as:Tag="h2", children, start=true, ...props }) {
  const enabled=useContext(HeadingMotionContext);
  const ref=useRef(null);
  const played=useRef(false);
  const [frame,setFrame]=useState(null);
  const total=countLetters(children);
  useEffect(()=>{
    if (!enabled || !start || played.current || !total) return;
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(media.matches || !("IntersectionObserver" in window)) return;
    let observer, raf=0, timer=0;
    let lastTick=-1;
    const finish=()=>{cancelAnimationFrame(raf);clearTimeout(timer);setFrame(null);};
    function animate(){
      if(played.current || media.matches) return;
      played.current=true;
      const duration=total>12?980:750;
      const begin=performance.now();
      const draw=now=>{
        const progress=clamp((now-begin)/duration);
        const tick=Math.floor((now-begin)/42);
        if(progress>=1){setFrame(null);return;}
        if(tick!==lastTick){lastTick=tick;setFrame({progress,tick});}
        raf=requestAnimationFrame(draw);
      };
      raf=requestAnimationFrame(draw);
    }
    observer=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting)){
        observer.disconnect();
        timer=window.setTimeout(animate, 70);
      }
    },{threshold:.18});
    observer.observe(ref.current);
    const onMotion=event=>{if(event.matches){observer.disconnect();finish();}};
    media.addEventListener("change",onMotion);
    return ()=>{observer.disconnect();cancelAnimationFrame(raf);clearTimeout(timer);media.removeEventListener("change",onMotion);};
  },[enabled,start,total]);
  return <Tag ref={ref} {...props}>{frame?decodeChildren(children,frame.progress,frame.tick,total,{n:0}):children}</Tag>;
}
