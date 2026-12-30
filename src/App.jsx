import CinematicScene from "./components/CinematicScene";
import AnimatedHeading, { HeadingMotionContext } from "./components/AnimatedHeading";
import React from "react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import IntroLoader, { useIntroSequence } from "./components/IntroLoader";
import ProfileCard from "./components/ProfileCard";
import ScrollIndicator from "./components/ScrollIndicator";
import Hero from "./components/Hero";
import WorkPage from "./components/WorkPage";
import WorkScrollFlight from "./components/WorkScrollFlight";
import useTitleScrollZoom from "./components/useTitleScrollZoom";
import Starfield from "./components/Starfield";
import FloatingTools from "./components/FloatingTools";
import ProjectCard from "./components/ProjectCard";
import ProjectModal from "./components/ProjectModal";
import Skills from "./components/Skills";
import CareerTimeline from "./components/CareerTimeline";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import { projects } from "./data/projects";
export default function App() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light",
  );
  const { phase, finish } = useIntroSequence();
  const [hash, setHash] = useState(() => window.location.hash);
  const isWork = hash === "#work" || hash.startsWith("#work/");
  const previousPage = useRef(isWork);
  const [flight, setFlight] = useState(null);
  const departing = !!flight;
  const homeLayout = useRef(null);
  const completeFlight = useCallback(() => {
    if (window.location.hash !== "#work") window.history.pushState(null, "", "#work");
    setHash("#work");
    setFlight(null);
  }, []);
  function openWork(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || motionPaused) return;
    event.preventDefault();
    if (departing) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const layout = homeLayout.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
    setFlight({x,y, width:rect.width, height:rect.height, layoutX:x-layout.left, layoutY:y-layout.top});
  }
  useEffect(() => {
    const update = () => { setFlight(null); setHash(window.location.hash); };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  useLayoutEffect(() => {
    const changedPage = previousPage.current !== isWork;
    previousPage.current = isWork;
    if (hash === "#work") {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("work-title")?.focus({ preventScroll: true });
    } else if (isWork || changedPage) {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ behavior: changedPage ? "instant" : "smooth", block: "start" });
      else window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [hash, isWork]);
  const [motionPaused, setMotionPaused] = useState(false);
  const [active, setActive] = useState("home");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  useTitleScrollZoom(phase === "ready" && !motionPaused, isWork, filter);
  const projectTrigger = useRef(null);
  function openProject(project, trigger) {
    projectTrigger.current = trigger;
    setSelected(project);
  }
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme-v2", theme)
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#141413" : "#ffffff");;
    } catch {}
  }, [theme]);
  useEffect(() => {
    if (isWork) return;
    const reveals = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            reveals.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document
      .querySelectorAll(".reveal")
      .forEach((element) => reveals.observe(element));
    const ids = ["home", "projects", "experience", "education", "skills", "contact"];
    const targets = ids.map(id => document.getElementById(id));
    let activeFrame = 0, lastActive = "";
    const updateActive = () => {
      activeFrame = 0;
      let current = ids[0];
      for (const target of targets) {
        if (target?.getBoundingClientRect().top <= window.innerHeight * .38) current = target.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) current = "contact";
      if (current !== lastActive) { lastActive = current; setActive(current); }
    };
    const scheduleActive = () => { if (!activeFrame) activeFrame = requestAnimationFrame(updateActive); };
    window.addEventListener("scroll", scheduleActive, { passive: true });
    window.addEventListener("resize", scheduleActive);
    scheduleActive();
    return () => {
      reveals.disconnect();
      cancelAnimationFrame(activeFrame);
      window.removeEventListener("scroll", scheduleActive);
      window.removeEventListener("resize", scheduleActive);
    };
  }, [isWork]);
  // Scroll-linked cinematic entrances and departures, without pinning or
  // intercepting scrolling. Measure layout offsets, not transformed bounds.
  useEffect(() => {
    if (isWork || phase !== "ready") return;
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    const sections=Array.from(document.querySelectorAll("#main > section.reveal"));
    const selector=".filter-tabs, .projects-list > .project-row, .skills-grid > .skill, .section-intro, .about-section > p, .interest-tags, .contact-section > form";
    let items=[], geometry=[], raf=0, dirty=true, disposed=false;
    const previous=new Map();
    const clamp=n=>Math.max(0,Math.min(1,n));
    const ease=n=>{const t=clamp(n);return t*t*(3-2*t);};
    function yOf(node){let y=0;for(let el=node;el;el=el.offsetParent)y+=el.offsetTop;return y;}
    function update(){
      raf=0;
      const vh=window.innerHeight, top=window.scrollY;
      if(dirty){
        geometry=items.map(el=>({el,absoluteY:yOf(el),h:el.offsetHeight}));
        dirty=false;
      }
      const reduced=media.matches;
      for(const {el,absoluteY,h} of geometry){
        const y=absoluteY-top;
        const enter=(reduced?1:ease((vh*.95-y)/(vh*.42))).toFixed(4);
        const leave=(reduced?0:ease((vh*.13-y-h)/(vh*.28))).toFixed(4);
        const key=enter+"/"+leave;
        if(previous.get(el)===key)continue;
        previous.set(el,key);
        el.style.setProperty("--cinema-enter",enter);
        el.style.setProperty("--cinema-leave",leave);
      }
    }
    function schedule(){if(!disposed&&!raf)raf=requestAnimationFrame(update);}
    function invalidate(){dirty=true;schedule();}
    function collect(){
      sections.forEach(section=>section.classList.add("cinema-section"));
      items=sections.flatMap(section=>Array.from(section.querySelectorAll(selector)));
      items.forEach(el=>el.classList.add("cinema-item"));
      schedule();
    }
    collect();
    const resize = "ResizeObserver" in window ? new ResizeObserver(invalidate) : null;
    [document.getElementById("main"),...sections,...items].filter(Boolean).forEach(el=>resize?.observe(el));
    document.fonts?.ready.then(invalidate);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",invalidate);
    media.addEventListener("change",schedule);
    return ()=>{
      disposed=true;
      resize?.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",invalidate);
      media.removeEventListener("change",schedule);
      sections.forEach(section=>section.classList.remove("cinema-section"));
      items.forEach(el=>{el.classList.remove("cinema-item");el.style.removeProperty("--cinema-enter");el.style.removeProperty("--cinema-leave");});
    };
  }, [isWork,phase,filter]);
  // Follow the visitor's actual scroll position after the opening sequence.
  useEffect(() => {
    if (phase !== "ready" || isWork) return;
    const hero = document.getElementById("home");
    if (!hero) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let start = 0, lastProgress = "";
    function update() {
      frame = 0;
      const progress = media.matches ? 0 : Math.min(1, Math.max(0,
        (window.scrollY - start) / Math.max(360, window.innerHeight * .8)));
      const key = progress.toFixed(4);
      if(key !== lastProgress){lastProgress=key;hero.style.setProperty("--scroll-depth", key);}
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function measure() {
      hero.style.setProperty("--scroll-depth", "0");
      lastProgress = "";
      start = Math.max(0, hero.getBoundingClientRect().top + window.scrollY - 150);
      schedule();
    }
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    media.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      media.removeEventListener("change", schedule);
      hero.style.removeProperty("--scroll-depth");
    };
  }, [phase, isWork]);
  return (
    <>
      {phase !== "ready" && <IntroLoader phase={phase} onComplete={finish} />}
      <HeadingMotionContext.Provider value={phase === "ready" && !departing}>
      <div className={`portfolio-stage intro-${phase}`} inert={phase !== "ready"}>
      <Starfield paused={motionPaused || phase !== "ready"} />
      <FloatingTools motionPaused={motionPaused} setMotionPaused={setMotionPaused} />
      <a className="skip-link" href={isWork ? "#work" : "#main"} onClick={isWork ? (event) => { event.preventDefault(); document.getElementById("work-title")?.focus(); } : undefined}>
        Skip to content
      </a>
      <Navbar
        theme={theme}
        active={isWork ? "projects" : active}
        toggleTheme={() =>
          setTheme((current) => (current === "dark" ? "light" : "dark"))
        }
      />
      {!isWork && <>
      <ScrollIndicator active={active} />
      <div ref={homeLayout} className="page-layout" inert={departing}>
        <ProfileCard animate={phase === "ready" && !motionPaused && !departing} />
        <main id="main">
          <Hero onExplore={openWork} departing={departing} />
          <section id="projects" className="section reveal">
            <CinematicScene>
            <AnimatedHeading as="h2" className="section-heading">
              SELECTED
              <br />
              <span className="muted-title">PROJECTS.</span>
            </AnimatedHeading>
            </CinematicScene>
            <div className="filter-tabs" aria-label="Filter projects">
              {["All", "Web Development", "AI & Data"].map((value) => (
                <button
                  key={value}
                  aria-pressed={filter === value}
                  className={filter === value ? "selected" : ""}
                  onClick={() => setFilter(value)}
                >
                  {value}
                </button>
              ))}
            </div>
            <div className="projects-list">
              {projects
                .filter(
                  (project) => filter === "All" || project.category === filter,
                )
                .map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onOpen={openProject}
                  />
                ))}
            </div>
          </section>
          <CareerTimeline />
          <Skills />
          <section className="section reveal about-section">
            <CinematicScene>
            <AnimatedHeading as="h2" className="section-heading">
              BEYOND
              <br />
              <span className="muted-title">THE CODE.</span>
            </AnimatedHeading>
            </CinematicScene>
            <p>
              Originally from Myanmar, now learning and creating in Bangkok. I
              enjoy the space where design and engineering meet — making
              something useful, then making it feel right.
            </p>
            <p>
              When I'm away from the screen, you'll find me on the football
              pitch, practicing my English, or finding inspiration for the next
              thing to build.
            </p>
            <div className="interest-tags">
              <span>⚽ Football</span>
              <span>✳ Visual design</span>
              <span>⌘ Creative technology</span>
            </div>
          </section>
          <ContactForm />
          <Footer />
        </main>
      </div>
      {selected && (
        <ProjectModal project={selected} returnFocus={projectTrigger.current} onClose={() => setSelected(null)} />
      )}
      </>}
      {(isWork || departing) && <WorkScrollFlight flight={flight} homeLayout={homeLayout} onComplete={completeFlight}><WorkPage /></WorkScrollFlight>}
      </div>
      </HeadingMotionContext.Provider>
    </>
  );
}
