import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SkillDetail = ({ skill }) => {
  return (
    <AnimatePresence mode="wait">
      {skill && (
        <motion.div
          key={skill.id}
          className="skill-detail glass-card"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="skill-detail-header">
            <div className="skill-detail-title">
              <span className="skill-detail-icon">{skill.icon}</span>
              <h3>{skill.name}</h3>
            </div>
            <div className="skill-detail-meta">
              <span className="experience">{skill.yearsExperience} years</span>
              <div className="proficiency-bar">
                <motion.div
                  className="proficiency-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.proficiency}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                />
              </div>
              <span className="proficiency-text">{skill.proficiency}%</span>
            </div>
          </div>

          <div className="skill-detail-content">
            {skill.description.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {skill.tags && (
            <div className="skill-tags">
              {skill.tags.map((tag, idx) => (
                <span key={idx} className="skill-tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SkillDetail;
