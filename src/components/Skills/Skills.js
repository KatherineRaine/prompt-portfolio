import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SkillCard from './SkillCard';
import SkillDetail from './SkillDetail';
import { skillsData } from '../../data/skills';
import './Skills.scss';

const Skills = () => {
  const [selectedSkill, setSelectedSkill] = useState(null);

  const handleSkillClick = (skill) => {
    if (selectedSkill?.id === skill.id) {
      setSelectedSkill(null);
    } else {
      setSelectedSkill(skill);
    }
  };

  return (
    <div className="skills">
      <div className="container">
        <motion.h2
          className="section-title gradient-text"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Technical Skills
        </motion.h2>

        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              isActive={selectedSkill?.id === skill.id}
              onClick={() => handleSkillClick(skill)}
              index={index}
            />
          ))}
        </div>

        <SkillDetail skill={selectedSkill} />
      </div>
    </div>
  );
};

export default Skills;
