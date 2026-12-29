import React from 'react';
import './Hero.scss';

const Hero = () => (
  <div className="hero">
    <div className="hero-text">
      <h1>
        Hi,<br />
        I'm Katherine Raine<br />
        Software Developer
      </h1>
      <p>C# &amp; Unity, Python and full-stack development</p>
      <a className="button" href="#contact">Get in touch</a>
    </div>
    <div className="hero-mark" aria-hidden="true">
      <span>K</span>
      <span>R</span>
    </div>
  </div>
);

export default Hero;
