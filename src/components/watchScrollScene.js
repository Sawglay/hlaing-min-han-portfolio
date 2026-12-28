// Schedule a scene only while its track is near the viewport. The observer
// also handles entering/leaving via direct anchors or fast scroll jumps.
export default function watchScrollScene(track, panel, draw) {
  let frame = 0;
  let near = true;
  let pin = 0, travel = 1;
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  function run() {
    frame = 0;
    if (!media.matches && !document.hidden) draw({
      rect: track.getBoundingClientRect(),
      viewport: window.innerHeight,
      pin, travel,
    });
  }
  function schedule() {
    if (near && !media.matches && !document.hidden && !frame)
      frame = requestAnimationFrame(run);
  }
  function measure() {
    pin = parseFloat(getComputedStyle(panel).top) || 0;
    travel = Math.max(1, track.offsetHeight - panel.offsetHeight);
    schedule();
  }
  const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    near = entries[0].isIntersecting;
    if (near) measure();
    else if (frame) { cancelAnimationFrame(frame); frame = 0; }
  }, { rootMargin: "160px 0px" }) : null;
  observer?.observe(track);
  const resize = "ResizeObserver" in window ? new ResizeObserver(() => {
    if (near) measure();
  }) : null;
  resize?.observe(track);
  resize?.observe(panel);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", measure);
  document.addEventListener("visibilitychange", schedule);
  media.addEventListener("change", measure);
  measure();
  return () => {
    cancelAnimationFrame(frame);
    observer?.disconnect();
    resize?.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", measure);
    document.removeEventListener("visibilitychange", schedule);
    media.removeEventListener("change", measure);
  };
}
