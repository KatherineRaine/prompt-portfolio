import React from 'react';
import ExperienceCard from './ExperienceCard';
import { experienceData } from '../../data/experience';
import './Experience.scss';

const Experience = () => (
  <div className="container">
    <h2 className="section-title">Work Experience</h2>
    <ol className="timeline">
      {experienceData.map((experience) => (
        <ExperienceCard key={experience.id} experience={experience} />
      ))}
    </ol>
  </div>
);

export default Experience;
