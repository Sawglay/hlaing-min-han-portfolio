import React from "react";
import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import IntroLoader, { useIntroSequence } from "./components/IntroLoader";
import ProfileCard from "./components/ProfileCard";
import ScrollIndicator from "./components/ScrollIndicator";
import Hero from "./components/Hero";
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
  const phase = useIntroSequence();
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
    const updateActive = () => {
      const ids = ["home", "projects", "experience", "skills", "contact"];
      let current = ids[0];
      for (const id of ids) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight * .38) current = id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) current = "contact";
      setActive(current);
    };
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    updateActive();
    return () => {
      reveals.disconnect();
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);
  // Follow the visitor's actual scroll position after the opening sequence.
  useEffect(() => {
    if (phase !== "ready") return;
    const hero = document.getElementById("home");
    if (!hero) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let start = 0;
    function update() {
      frame = 0;
      const progress = media.matches ? 0 : Math.min(1, Math.max(0,
        (window.scrollY - start) / Math.max(360, window.innerHeight * .8)));
      hero.style.setProperty("--scroll-depth", progress.toFixed(4));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function measure() {
      hero.style.setProperty("--scroll-depth", "0");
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
  }, [phase]);
  return (
    <>
      {phase !== "ready" && <IntroLoader phase={phase} />}
      <div className={`portfolio-stage intro-${phase}`} inert={phase === "loading"}>
      <Starfield paused={motionPaused} />
      <FloatingTools motionPaused={motionPaused} setMotionPaused={setMotionPaused} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar
        theme={theme}
        active={active}
        toggleTheme={() =>
          setTheme((current) => (current === "dark" ? "light" : "dark"))
        }
      />
      <ScrollIndicator active={active} />
      <div className="page-layout">
        <ProfileCard />
        <main id="main">
          <Hero />
          <section id="projects" className="section reveal">
            <div className="section-label">
              A FEW THINGS I'VE BEEN WORKING ON
            </div>
            <h2 className="section-heading">
              SELECTED
              <br />
              <span className="muted-title">PROJECTS.</span>
            </h2>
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
            <div className="section-label">MY JOURNEY SO FAR</div>
            <h2 className="section-heading">
              ALWAYS
              <br />
              <span className="muted-title">BUILDING.</span>
            </h2>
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
            <div className="section-label">A LITTLE MORE HUMAN</div>
            <h2 className="section-heading">
              BEYOND
              <br />
              <span className="muted-title">THE CODE.</span>
            </h2>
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
      </div>
    </>
  );
}
