import React from "react";
import AnimatedHeading from "./AnimatedHeading";
import CinematicScene from "./CinematicScene";
import { education, experience } from "../data/career";

function TimelineSection({ id, title, entries }) {
  return (
    <section id={id} className="section reveal career-section" aria-labelledby={id + "-heading"}>
      <CinematicScene>
        <AnimatedHeading as="h2" id={id + "-heading"} className="section-heading career-heading">
          {title}<span className="accent-dot">.</span>
        </AnimatedHeading>
      </CinematicScene>
      <ol className="career-timeline">
        {entries.map((entry) => (
          <li key={entry.title} className="timeline-entry">
            <div className="timeline-period">{entry.period}</div>
            <article className="timeline-copy">
              <h3>{entry.title}</h3>
              <p className="timeline-organization">{entry.organization}</p>
              <p className="timeline-description">{entry.description}</p>
              {entry.highlights?.length > 0 && (
                <ul className="timeline-highlights">
                  {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function CareerTimeline() {
  return <>
    <TimelineSection id="experience" title="EXPERIENCE" entries={experience} />
    <TimelineSection id="education" title="EDUCATION" entries={education} />
  </>;
}
