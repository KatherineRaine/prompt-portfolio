import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faExternalLinkAlt, faTimes, faDownload, faPlay } from '@fortawesome/free-solid-svg-icons';

const ProjectModal = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="project-modal"
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.3 }}
          >
            <button className="modal-close" onClick={onClose}>
              <FontAwesomeIcon icon={faTimes} />
            </button>

            <div className="modal-content">
              <div className="modal-media">
                {project.video ? (
                  <video
                    src={project.video}
                    className="modal-video"
                    controls
                    loop
                  />
                ) : project.image ? (
                  <img src={project.image} alt={project.title} className="modal-image" />
                ) : (
                  <div className="modal-placeholder">
                    <span className="placeholder-icon">🚀</span>
                  </div>
                )}
              </div>

              <div className="modal-body">
                <div className="modal-header">
                  <div>
                    <div className="modal-category">{project.category}</div>
                    <h2 className="modal-title gradient-text">{project.title}</h2>
                    <p className="modal-subtitle">{project.subtitle}</p>
                  </div>
                </div>

                <div className="modal-description">
                  {project.description.split('\n\n').map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {project.features && (
                  <div className="modal-features">
                    <h3>Key Features</h3>
                    <ul>
                      {project.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="modal-tech">
                  <h3>Technologies Used</h3>
                  <div className="tech-list">
                    {project.techStack.map((tech, idx) => (
                      <span key={idx} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="modal-links">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-link"
                    >
                      <FontAwesomeIcon icon={faGithub} />
                      <span>View Code</span>
                    </a>
                  )}
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-link"
                    >
                      <FontAwesomeIcon icon={faExternalLinkAlt} />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-link"
                    >
                      <FontAwesomeIcon icon={faPlay} />
                      <span>Watch Demo</span>
                    </a>
                  )}
                  {project.links.download && (
                    <a
                      href={project.links.download}
                      download
                      className="modal-link"
                    >
                      <FontAwesomeIcon icon={faDownload} />
                      <span>Download</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
