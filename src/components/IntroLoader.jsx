import React, { useEffect, useState } from "react";

export function useIntroSequence() {
  const [phase, setPhase] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.location.hash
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

  useEffect(() => {
    if (phase !== "entering") return;
    const timer = window.setTimeout(() => setPhase("ready"), 1650);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "ready") return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = original; };
  }, [phase]);

  return phase;
}

export default function IntroLoader({ phase }) {
  return (
    <div className={`intro-loader ${phase === "entering" ? "is-exiting" : ""}`} role="status" aria-label="Loading portfolio">
      <div className="loader-center">
        <div className="loader-equalizer" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => <span key={i} style={{ "--bar-index": i }} />)}
        </div>
        <span className="loader-label">HLAING MIN HAN</span>
      </div>
    </div>
  );
}
