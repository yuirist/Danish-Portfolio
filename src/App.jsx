import React from 'react';
import './App.css';
import NavBar from './components/NavBar';
import Divider from './components/Divider';
import Footer from './components/Footer';
import Hero from './pages/Hero';
import Education from './pages/Education';
import Experience from './pages/Experience';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

const App = () => (
  <>
    <a className="skip-link" href="#home">Skip to content</a>
    <NavBar />
    <main>
      <Hero />
      <Education />
      <Divider />
      <Experience />
      <Divider />
      <Projects />
      <Divider />
      <Skills />
      <Divider />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
