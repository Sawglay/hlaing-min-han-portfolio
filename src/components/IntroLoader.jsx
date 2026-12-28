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
    let minimum, maximum;
    const start = () => { if (!cancelled) setPhase("entering"); };
    const stopMotion = (event) => { if (event.matches) setPhase("ready"); };
    media.addEventListener("change", stopMotion);
    // Allow the typography to settle, with a strict upper time limit.
    Promise.all([
      new Promise(resolve => { minimum = window.setTimeout(resolve, 2850); }),
      document.fonts?.ready ?? Promise.resolve(),
    ]).then(start, start);
    maximum = window.setTimeout(start, 3600);
    return () => {
      cancelled = true;
      window.clearTimeout(minimum);
      window.clearTimeout(maximum);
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
    const timer = window.setTimeout(finish, 1350);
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
        <div className="loader-word loader-word-developer">
          {"DEVELOPER".split("").map((letter, index) => (
            <span className="loader-letter" key={index}><span style={{
              "--letter-index": index,
              "--leave-index": Math.abs(index - 4),
            }}>{letter}</span></span>
          ))}
        </div>
        <div className="loader-word loader-word-driven">
          {"DRIVEN".split("").map((letter, index) => (
            <span className="loader-letter" key={index}><span style={{
              "--letter-index": index,
            }}>{letter}</span></span>
          ))}
        </div>
      </div>
      <div className="loader-sweep" aria-hidden="true" />
    </div>
  );
}
