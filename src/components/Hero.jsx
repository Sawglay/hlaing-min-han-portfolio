import AnimatedHeading from "./AnimatedHeading";
import FractalGlass from "./FractalGlass";
import React from "react";
import Icon from "./Icon";
import { MousePointer2 } from "lucide-react";
export default function Hero({ onExplore, departing }) {
  function moveCursor(event) {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    button.style.setProperty("--cursor-x", `${event.clientX - rect.left}px`);
    button.style.setProperty("--cursor-y", `${event.clientY - rect.top}px`);
  }
  return (
    <section id="home" className="hero section">
      <FractalGlass variant="intro" />
      <AnimatedHeading as="h1">
        FULLSTACK
        <br />
        <span className="muted-title">
          DEVELOPER<span className="accent-dot">.</span>
        </span>
      </AnimatedHeading>
      <p className="hero-description">
        I build things that <span>look good</span>
        <br className="desktop-break" /> and work even better.
      </p>
      <p className="hero-detail">
        Computer science student in Bangkok, blending full-stack development,
        thoughtful design, and a growing interest in AI.
      </p>
      <div className="hero-actions">
        <a className="button primary explore-work-button" href="#work"
          onClick={onExplore} onPointerEnter={moveCursor} onPointerMove={moveCursor} aria-busy={departing}>
          <span className="explore-label">Explore my work</span>
          <span className="explore-shine" aria-hidden="true" />
          <span className="explore-cursor" aria-hidden="true">
            <MousePointer2 size={19} strokeWidth={2} />
          </span>
        </a>
        <a className="text-link" href="#contact">
          Have something in mind?
        </a>
      </div>
      <div className="specialty-grid">
        <a href="#projects" className="specialty orange">
          <Icon name="layers" size={29} />
          <span>
            IDEAS INTO
            <br />
            WORKING PRODUCTS.
          </span>
          <Icon className="specialty-end" name="code" size={24} />
        </a>
        <a href="#skills" className="specialty pale">
          <Icon name="palette" size={29} />
          <span>
            A DESIGNER'S EYE.
            <br />A DEVELOPER'S MIND.
          </span>
          <Icon className="specialty-end" name="spark" size={24} />
        </a>
      </div>
    </section>
  );
}
