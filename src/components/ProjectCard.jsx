import React from "react";
import Icon from "./Icon";
export function ProjectArtwork({ project, large = false }) {
  return project.image ? (
    <img
      className="project-image"
      src={project.image}
      alt={project.imageAlt}
      loading="lazy"
    />
  ) : (
    <div
      className={`project-art ${project.color} ${large ? "large" : ""}`}
      role="img"
      aria-label={`${project.name} illustrative project cover`}
    >
      <span className="art-brand">
        <Icon
          name={
            project.id === "medora"
              ? "spark"
              : project.id === "supplyconnect"
                ? "layers"
                : project.id === "exhibition"
                  ? "palette"
                  : "database"
          }
          size={17}
        />
        {project.name}
      </span>
      <strong>{project.label}</strong>
      <div className="mini-window" aria-hidden="true">
        <div className="window-top">
          <i />
          <i />
          <i />
        </div>
        <div className="window-body">
          <div className="window-sidebar" />
          <div className="window-content">
            <span />
            <div className="window-tiles">
              <i />
              <i />
              <i />
            </div>
            <div className="window-chart">
              <b />
              <b />
              <b />
              <b />
              <b />
              <b />
              <b />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function ProjectCard({ project, onOpen }) {
  return (
    <button
      className="project-row"
      onClick={(event) => onOpen(project, event.currentTarget)}
      aria-label={`View ${project.name} project details`}
    >
      <div className="project-thumb">
        <ProjectArtwork project={project} />
      </div>
      <div className="project-info">
        <span className="project-category">
          {project.category} · {project.year}
        </span>
        <h3>{project.name}</h3>
        <p>{project.type}</p>
        <div className="project-tags">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <span className="project-open">
        <Icon name="external" size={20} />
      </span>
    </button>
  );
}
