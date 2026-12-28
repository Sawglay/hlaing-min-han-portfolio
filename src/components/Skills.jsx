import CinematicScene from "./CinematicScene";
import AnimatedHeading from "./AnimatedHeading";
import React from "react";
import Icon from "./Icon";
const skills = [
  ["braces", "Java & JavaScript", "Interactive web experiences", "RE"],
  ["code", "Python & FastAPI", "APIs and application logic", "PY"],
  ["database", "PostgreSQL & SQL", "Structured, connected data", "DB"],
  ["palette", "Figma & Photoshop", "Interfaces and visual design", "FG"],
  ["layers", "Docker & Git", "Development and collaboration", "DK"],
  ["spark", "Tableau & Data", "Turning information into insight", "TB"],
];
export default function Skills() {
  return (
    <section id="skills" className="section reveal">
      <CinematicScene>
            <div className="section-label">MY EVERYDAY TOOLKIT</div>
      <AnimatedHeading as="h2" className="section-heading">
        SKILLS &<br />
        <span className="muted-title">TOOLS.</span>
      </AnimatedHeading>
            </CinematicScene>
      <p className="section-intro">
        The tools I use to connect good ideas with thoughtful execution.
      </p>
      <div className="skills-grid">
        {skills.map(([icon, name, detail, initials]) => (
          <div className="skill" key={name}>
            <span className={`skill-icon skill-${initials}`}>
              <Icon name={icon} size={26} />
            </span>
            <div>
              <h3>{name}</h3>
              <p>{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
