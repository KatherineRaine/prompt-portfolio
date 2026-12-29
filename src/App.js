import React from 'react';
import Navigation from './components/Navigation/Navigation';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Experience from './components/Experience/Experience';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import PalettePicker from './components/PalettePicker/PalettePicker';

// A design tool, not for visitors: shown by `npm start`, left out of a live build
// unless REACT_APP_PALETTE_PICKER=true is set.
const showPicker = process.env.NODE_ENV === 'development'
  || process.env.REACT_APP_PALETTE_PICKER === 'true';

function App() {
  return (
    <>
      <Navigation />
      <main>
        <section id="home"><Hero /></section>
        <section id="about"><About /></section>
        <section id="experience"><Experience /></section>
        <section id="skills"><Skills /></section>
        <section id="projects"><Projects /></section>
        <section id="contact"><Contact /></section>
      </main>
      {showPicker && <PalettePicker />}
    </>
  );
}

export default App;
