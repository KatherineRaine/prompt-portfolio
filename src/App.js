import React from 'react';
import FloatingNav from './components/Navigation/FloatingNav';
import ScrollProgress from './components/Navigation/ScrollProgress';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import BackToTop from './components/shared/BackToTop';
import ParticleBackground from './components/shared/ParticleBackground';
import './App.scss';

function App() {
  return (
    <div className="app">
      <ParticleBackground />
      <ScrollProgress />
      <FloatingNav />

      <section id="home" className="section-hero">
        <Hero />
      </section>

      <section id="about" className="section-about">
        <About />
      </section>

      <section id="skills" className="section-skills">
        <Skills />
      </section>

      <section id="projects" className="section-projects">
        <Projects />
      </section>

      <section id="contact" className="section-contact">
        <Contact />
      </section>

      <BackToTop />
    </div>
  );
}

export default App;
