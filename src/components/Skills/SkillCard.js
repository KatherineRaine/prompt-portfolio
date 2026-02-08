import React from 'react';
import { motion } from 'framer-motion';

const SkillCard = ({ skill, isActive, onClick, index }) => {
  return (
    <motion.div
      className={`skill-card ${isActive ? 'active' : ''}`}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="skill-icon">{skill.icon}</div>
      <h3 className="skill-name">{skill.name}</h3>
      <div className="skill-category">{skill.category}</div>
    </motion.div>
  );
};

export default SkillCard;
