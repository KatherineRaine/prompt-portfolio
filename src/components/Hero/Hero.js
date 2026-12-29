import React from 'react';
import PlayfulName from './PlayfulName';
import TypingText from './TypingText';
import './Hero.scss';

const roles = [
  'Software Developer',
  'C# & Unity Developer',
  'Python Developer',
  'Full-Stack Engineer'
];

const Hero = () => (
  <div className="hero">
    <div className="hero-mark" aria-hidden="true">
      <span>K</span>
      <span>R</span>
    </div>
    <h1>
      <small>Hi, I'm</small> <PlayfulName name="Katherine Raine" />
    </h1>
    <TypingText phrases={roles} />
    <a className="button" href="#contact">Get in touch</a>
  </div>
);

export default Hero;
