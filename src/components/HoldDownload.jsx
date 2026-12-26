import React, { useEffect, useRef, useState } from "react";
import { Download, Check } from "lucide-react";

const HOLD_MS = 950;
const DOWNLOAD_NAME = "Hlaing-Min-Han-CV.pdf";

export default function HoldDownload({ url }) {
  const [status, setStatus] = useState("idle");
  const holdTimer = useRef(null);
  const resetTimer = useRef(null);
  const active = useRef(null);

  function cancelHold() {
    if (holdTimer.current !== null) window.clearTimeout(holdTimer.current);
    holdTimer.current = null;
    active.current = null;
    setStatus(current => current === "holding" ? "idle" : current);
  }

  useEffect(() => {
    window.addEventListener("blur", cancelHold);
    function cancelOnEscape(event) { if (event.key === "Escape") cancelHold(); }
    window.addEventListener("keydown", cancelOnEscape);
    return () => {
      window.removeEventListener("blur", cancelHold);
      window.removeEventListener("keydown", cancelOnEscape);
      window.clearTimeout(holdTimer.current);
      window.clearTimeout(resetTimer.current);
    };
  }, []);

  function download() {
    if (!url) return;
    const link = document.createElement("a");
    link.href = url;
    link.download = DOWNLOAD_NAME;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setStatus("confirmed");
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setStatus("idle"), 1500);
  }

  function startHold(input) {
    if (!url || active.current !== null || status === "confirmed") return;
    active.current = input;
    setStatus("holding");
    holdTimer.current = window.setTimeout(() => {
      holdTimer.current = null;
      download();
      // The pointer/key must be released before another hold.
    }, HOLD_MS);
  }

  return (
    <button
      type="button"
      className={`hold-download hold-${status}`}
      style={{ "--hold-duration": `${HOLD_MS}ms` }}
      disabled={!url}
      aria-label="Hold to download CV"
      title={url ? "Hold for one second to download the PDF" : "CV not added yet"}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        startHold(event.pointerId);
      }}
      onPointerMove={event => {
        if (active.current !== event.pointerId) return;
        const r = event.currentTarget.getBoundingClientRect();
        if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) cancelHold();
      }}
      onPointerUp={event => { if (active.current === event.pointerId) cancelHold(); }}
      onPointerCancel={cancelHold}
      onLostPointerCapture={cancelHold}
      onBlur={cancelHold}
      onKeyDown={event => {
        if (event.key !== " " && event.key !== "Enter") return;
        event.preventDefault();
        if (!event.repeat) startHold("keyboard");
      }}
      onKeyUp={event => {
        if (event.key !== " " && event.key !== "Enter") return;
        event.preventDefault();
        if (active.current === "keyboard") cancelHold();
      }}
      onClick={event => {
        // Assistive technologies may activate a button without pointer/key events.
        if (event.detail === 0 && status !== "confirmed" && active.current === null && window.confirm("Download CV as PDF?")) download();
      }}
    >
      <span className="hold-download-fill" aria-hidden="true" />
      <span className="hold-download-content">
        {status === "confirmed" ? <Check size={15} /> : <Download size={15} />}
        <span>{status === "confirmed" ? "Confirmed" : status === "holding" ? "Keep holding…" : "Hold to download CV"}</span>
      </span>
      <span className="sr-only" role="status">{status === "confirmed" ? "Download requested." : ""}</span>
    </button>
  );
}
