import CinematicScene from "./components/CinematicScene";
import AnimatedHeading, { HeadingMotionContext } from "./components/AnimatedHeading";
import React from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import IntroLoader, { useIntroSequence } from "./components/IntroLoader";
import ProfileCard from "./components/ProfileCard";
import ScrollIndicator from "./components/ScrollIndicator";
import Hero from "./components/Hero";
import WorkPage from "./components/WorkPage";
import Starfield from "./components/Starfield";
import FloatingTools from "./components/FloatingTools";
import ProjectCard from "./components/ProjectCard";
import ProjectModal from "./components/ProjectModal";
import Skills from "./components/Skills";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import { projects } from "./data/projects";
export default function App() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );
  const { phase, finish } = useIntroSequence();
  const [hash, setHash] = useState(() => window.location.hash);
  const isWork = hash === "#work" || hash.startsWith("#work/");
  const previousPage = useRef(isWork);
  useEffect(() => {
    const update = () => setHash(window.location.hash);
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
  const projectTrigger = useRef(null);
  function openProject(project, trigger) {
    projectTrigger.current = trigger;
    setSelected(project);
  }
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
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
    const ids = ["home", "projects", "experience", "skills", "contact"];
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
    const selector=".filter-tabs, .projects-list > .project-row, .experience-list > article, .skills-grid > .skill, .section-intro, .about-section > p, .interest-tags, .contact-section > form";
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
      <HeadingMotionContext.Provider value={phase === "ready"}>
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
      {isWork ? <WorkPage /> : <>
      <ScrollIndicator active={active} />
      <div className="page-layout">
        <ProfileCard />
        <main id="main">
          <Hero />
          <section id="projects" className="section reveal">
            <CinematicScene>
            <div className="section-label">
              A FEW THINGS I'VE BEEN WORKING ON
            </div>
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
          <section id="experience" className="section reveal">
            <CinematicScene>
            <div className="section-label">MY JOURNEY SO FAR</div>
            <AnimatedHeading as="h2" className="section-heading">
              ALWAYS
              <br />
              <span className="muted-title">BUILDING.</span>
            </AnimatedHeading>
            </CinematicScene>
            <div className="experience-list">
              <article>
                <div className="experience-meta">
                  <span>EDUCATION</span>
                  <span>BANGKOK, THAILAND</span>
                </div>
                <h3>Computer Science</h3>
                <p className="experience-place">
                  La Trobe University
                </p>
                <p>
                  Studying software development, data, and AI.
                </p>
              </article>
              <article>
                <div className="experience-meta">
                  <span>Current</span>
                  <span>REMOTE</span>
                </div>
                <h3>Visual Designer</h3>
                <p>
                  Creating visual content and digital designs, with an eye for
                  clear layouts, strong typography, and the details that bring a
                  brand to life.
                </p>
              </article>
              <article>
                <div className="experience-meta">
                  <span>PREVIOUS EXPERIENCE</span>
                  <span>MYANMAR</span>
                </div>
                <h3>E-commerce Assistant</h3>
                <p>
                  Almost two years working across product management, UI-UX design,
                  quality assurance, and seasonal visual design.
                </p>
              </article>
            </div>
          </section>
          <Skills />
          <section className="section reveal about-section">
            <CinematicScene>
            <div className="section-label">A LITTLE MORE HUMAN</div>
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
      </div>
      </HeadingMotionContext.Provider>
    </>
  );
}
