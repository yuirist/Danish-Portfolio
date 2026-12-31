import React from 'react';
import './App.css';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Hero from './pages/Hero';
import About from './pages/About';
import Education from './pages/Education';
import Experience from './pages/Experience';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Achievements from './pages/Achievements';
import Contact from './pages/Contact';

const App = () => (
  <>
    <a className="skip-link" href="#home">Skip to content</a>
    <NavBar />
    <main>
      <Hero />
      <About />
      <Education />
      <Experience />
      <Projects />
      <Achievements />
      <Contact />
      <Skills />
    </main>
    <Footer />
  </>
);

export default App;
