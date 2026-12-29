import React from 'react';
import { motion } from 'framer-motion';

const ExperienceCard = ({ experience, index }) => {
  return (
    <motion.div
      className="experience-card"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
    >
      <div className="experience-header">
        {experience.logo && (
          <div className="experience-logo">
            <img src={experience.logo} alt={`${experience.company} logo`} />
          </div>
        )}
        <div className="experience-title">
          <h3>{experience.company}</h3>
          <p className="position">{experience.position}</p>
          <p className="period">{experience.period}</p>
        </div>
      </div>

      {experience.description && (
        <div className="experience-description">
          {experience.description.split('\n\n').map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      )}

      {experience.highlights && (
        <ul className="experience-highlights">
          {experience.highlights.map((highlight, idx) => (
            <li key={idx}>{highlight}</li>
          ))}
        </ul>
      )}

      {experience.projects && (
        <div className="experience-projects">
          {experience.projects.map((project) => (
            <details key={project.id}>
              <summary>{project.title}</summary>
              {project.description.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </details>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default ExperienceCard;
