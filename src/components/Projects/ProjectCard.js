import React from 'react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project, onClick, index }) => {
  const hasVideo = project.video;
  const hasImage = project.image;

  return (
    <motion.div
      className="project-card glass-card"
      onClick={onClick}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -10 }}
    >
      <div className="project-media">
        {hasVideo ? (
          <video
            src={project.video}
            className="project-video"
            loop
            muted
            playsInline
            onMouseEnter={(e) => e.target.play()}
            onMouseLeave={(e) => {
              e.target.pause();
              e.target.currentTime = 0;
            }}
          />
        ) : hasImage ? (
          <img src={project.image} alt={project.title} className="project-image" />
        ) : (
          <div className="project-placeholder">
            <span className="placeholder-icon">🚀</span>
          </div>
        )}
        <div className="project-overlay">
          <span className="view-details">View Details →</span>
        </div>
      </div>

      <div className="project-content">
        <div className="project-category">{project.category}</div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>

        <div className="project-tech">
          {project.techStack.slice(0, 3).map((tech, idx) => (
            <span key={idx} className="tech-badge">
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="tech-badge more">+{project.techStack.length - 3}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
