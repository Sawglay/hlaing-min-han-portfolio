import React, { useCallback, useEffect, useState } from "react";

export function useIntroSequence() {
  const [phase, setPhase] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    (window.location.hash && window.location.hash !== "#home")
      ? "ready" : "loading"
  );

  useEffect(() => {
    if (phase !== "loading") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    const start = () => { if (!cancelled) setPhase("entering"); };
    const stopMotion = (event) => { if (event.matches) setPhase("ready"); };
    media.addEventListener("change", stopMotion);
    // Fixed 3.22s typographic sequence + 0.78s curtain = 4 seconds.
    // The font fallback is readable while fonts finish loading.
    const minimum = window.setTimeout(start, 3220);
    return () => {
      cancelled = true;
      window.clearTimeout(minimum);
      media.removeEventListener("change", stopMotion);
    };
  }, [phase]);

  // The curtain itself signals completion. The timer is only a safety net
  // for browsers that suppress animation events or change motion preferences.
  const finish = useCallback(() => setPhase(current => current === "entering" ? "ready" : current), []);
  useEffect(() => {
    if (phase !== "entering") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stopMotion = event => { if (event.matches) finish(); };
    if (media.matches) finish();
    const timer = window.setTimeout(finish, 1000);
    media.addEventListener("change", stopMotion);
    return () => {
      window.clearTimeout(timer);
      media.removeEventListener("change", stopMotion);
    };
  }, [phase, finish]);

  useEffect(() => {
    if (phase === "ready") return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = original; };
  }, [phase]);

  return { phase, finish };
}

export default function IntroLoader({ phase, onComplete }) {
  return (
    <div className={`intro-loader ${phase === "entering" ? "is-exiting" : ""}`} role="status" aria-label="Loading portfolio"
      onAnimationEnd={event => {
        if (event.target === event.currentTarget && event.animationName === "loader-curtain") onComplete();
      }}>
      <div className="loader-labels" aria-hidden="true">
        <span className="loader-label loader-label-name">HLAING MIN HAN</span>
        <span className="loader-label loader-label-focus">DESIGN &amp; CODE</span>
        <span className="loader-label loader-label-location">BANGKOK, THAILAND</span>
      </div>
      <div className="loader-title" aria-hidden="true">
        <div className="loader-word loader-word-developer"><span>DEVELOPER</span></div>
        <div className="loader-word loader-word-driven"><span>DRIVEN</span></div>
      </div>
      <div className="loader-water" aria-hidden="true"><i/><i/></div>
    </div>
  );
}
