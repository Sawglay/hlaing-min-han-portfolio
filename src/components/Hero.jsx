import AnimatedHeading from "./AnimatedHeading";
import FractalGlass from "./FractalGlass";
import React from "react";
import Icon from "./Icon";
export default function Hero() {
  return (
    <section id="home" className="hero section">
      <FractalGlass variant="intro" />
      <div className="eyebrow">
        <span className="tiny-star">✳</span> DEVELOPER · DESIGNER · CURIOUS MIND
      </div>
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
        <a className="button primary" href="#work">
          Explore my work <Icon name="folder" size={17} />
        </a>
        <a className="text-link" href="#contact">
          Have something in mind?
        </a>
      </div>
      <div className="hero-notes">
        <div>
          <strong>DEVELOP.</strong>
          <span>Useful products, built with care.</span>
        </div>
        <div>
          <strong>DESIGN.</strong>
          <span>Simple experiences, considered details.</span>
        </div>
        <div>
          <strong>DISCOVER.</strong>
          <span>Always learning what comes next.</span>
        </div>
      </div>
      <div className="specialty-grid">
        <a href="#projects" className="specialty orange">
          <Icon name="layers" size={29} />
          <span>
            IDEAS INTO
            <br />
            WORKING PRODUCTS.
          </span>
          <small>Full-stack development</small>
          <Icon className="specialty-end" name="code" size={24} />
        </a>
        <a href="#skills" className="specialty pale">
          <Icon name="palette" size={29} />
          <span>
            A DESIGNER'S EYE.
            <br />A DEVELOPER'S MIND.
          </span>
          <small>Interfaces, data & AI</small>
          <Icon className="specialty-end" name="spark" size={24} />
        </a>
      </div>
    </section>
  );
}
