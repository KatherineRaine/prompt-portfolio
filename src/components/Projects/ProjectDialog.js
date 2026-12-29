import React, { useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faDownload, faExternalLinkAlt, faPlay, faTimes } from '@fortawesome/free-solid-svg-icons';
import AppTree from './AppTree';

const linkTypes = [
  { key: 'github', label: 'View code', icon: faGithub },
  { key: 'live', label: 'Live site', icon: faExternalLinkAlt },
  { key: 'demo', label: 'Watch demo', icon: faPlay },
  { key: 'download', label: 'Download', icon: faDownload }
];

const ProjectDialog = ({ project, onClose }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className={`project-dialog${project.appTree ? ' is-wide' : ''}`}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => event.target === ref.current && ref.current.close()}
    >
      <button
        type="button"
        className="dialog-close"
        aria-label="Close"
        onClick={() => ref.current.close()}
      >
        <FontAwesomeIcon icon={faTimes} />
      </button>

      {project.appTree ? (
        <AppTree />
      ) : project.video ? (
        // Nothing downloads until play is pressed.
        <video src={project.video} poster={project.image} preload="none" controls loop playsInline />
      ) : (
        <img src={project.image} alt={`${project.title} screenshot`} />
      )}

      <div className="dialog-body">
        <p className="project-category">{project.category}</p>
        <h2 id="project-dialog-title">{project.title}</h2>
        {project.description.split('\n\n').map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <h3>Key features</h3>
        <ul className="dialog-features">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>

        <h3>Built with</h3>
        <div className="project-tags">
          {project.techStack.map((tech) => <span className="tag" key={tech}>{tech}</span>)}
        </div>

        <div className="dialog-links">
          {linkTypes.filter(({ key }) => project.links[key]).map(({ key, label, icon }) => (
            <a
              key={key}
              className="button"
              href={project.links[key]}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={icon} />
              {label}
            </a>
          ))}
        </div>
      </div>
    </dialog>
  );
};

export default ProjectDialog;
