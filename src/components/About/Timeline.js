import React from 'react';
import ExperienceCard from './ExperienceCard';
import { motion } from 'framer-motion';

const Timeline = ({ experiences }) => {
  return (
    <div className="timeline">
      <motion.div
        className="timeline-line"
        initial={{ height: 0 }}
        whileInView={{ height: '100%' }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
      />

      <div className="timeline-content">
        {experiences.map((experience, index) => (
          <div key={experience.id} className="timeline-item">
            <motion.div
              className="timeline-dot"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.2 + 0.3 }}
            />
            <ExperienceCard experience={experience} index={index} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
