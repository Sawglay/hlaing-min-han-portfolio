import React from "react";
import { useEffect, useRef } from "react";
import Icon from "./Icon";
import { ProjectArtwork } from "./ProjectCard";
export default function ProjectModal({ project, onClose, returnFocus }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      element.close();
      returnFocus?.focus();
    };
  }, [returnFocus]);
  return (
    <dialog
      ref={dialog}
      className="project-modal"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="modal-title"
    >
      <div className="modal-inner">
        <button
          autoFocus
          className="modal-close icon-button"
          onClick={onClose}
          aria-label="Close project details"
        >
          <Icon name="close" />
        </button>
        <ProjectArtwork project={project} large />
        <div className="modal-copy">
          <div className="eyebrow">
            {project.category} · {project.year}
          </div>
          <h2 id="modal-title">{project.name}</h2>
          <p className="modal-lead">{project.description}</p>
          <p>{project.details}</p>
          <div className="modal-role">
            <span>MY CONTRIBUTION</span>
            <strong>{project.role}</strong>
          </div>
          <div className="project-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="modal-links">
            {project.liveUrl && (
              <a
                className="button primary"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                Live project <Icon name="external" size={17} />
              </a>
            )}
            {project.sourceUrl && (
              <a
                className="button secondary"
                href={project.sourceUrl}
                target="_blank"
                rel="noreferrer"
              >
                Source code <Icon name="github" size={17} />
              </a>
            )}
            {!project.liveUrl && !project.sourceUrl && (
              <p className="project-note">Project links will be added soon.</p>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
