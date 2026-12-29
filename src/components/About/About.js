import React from 'react';
import ExperienceCard from './ExperienceCard';
import { experienceData } from '../../data/experience';
import './About.scss';

const About = () => (
  <div className="container about">
    <h2 className="section-title">About Me</h2>

    <div className="about-intro">
      <p>
        I'm a recent Computer Science graduate from UBC with a passion for software development.
        During my studies, I focused on algorithm design, machine learning, AI, computer graphics,
        computer vision, networking, functional languages, databases, and frontend design.
      </p>
      <p>
        When I'm not coding, you can find me writing poetry, painting, baking, playing board games
        or video games, watching TV shows (I have a spreadsheet tracking 170+ shows!), spending time
        with dogs, enjoying poutine, listening to Ace of Base, watching stand-up comedy, wearing
        cardigans, or enjoying summer days.
      </p>
    </div>

    <h3 className="about-subtitle">Work Experience</h3>
    <ol className="timeline">
      {experienceData.map((experience) => (
        <ExperienceCard key={experience.id} experience={experience} />
      ))}
    </ol>
  </div>
);

export default About;
