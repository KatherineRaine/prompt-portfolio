import React from 'react';
import { motion } from 'framer-motion';
import Timeline from './Timeline';
import { experienceData } from '../../data/experience';
import './About.scss';

const About = () => {
  return (
    <div className="about">
      <div className="container">
        <motion.h2
          className="section-title gradient-text"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <div className="about-content">
          <motion.div
            className="about-intro glass-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="intro-image">
              <img src="/assets/images/katherine-profile.jpg" alt="Katherine" />
            </div>
            <div className="intro-text">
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
          </motion.div>

          <motion.div
            className="about-experience"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="subsection-title">Work Experience</h3>
            <Timeline experiences={experienceData} />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
