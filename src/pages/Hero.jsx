import React from 'react';
import './Hero.css';
import Strings from '../components/Strings';
import Portrait from '../assets/danish-guitar.webp';

const Hero = () => (
  <section className="hero" id="home">
    <div className="hero-grid wrap">
      <div className="hero-text">
        <h1>
          <span>Hi, I&apos;m Danish.</span>
          {' '}
          <span>Developer,</span>
          {' '}
          <span>videographer and</span>
          {' '}
          <span>content creator.</span>
        </h1>
        <div className="hero-actions">
          <a className="button button-main" href="#projects">See my projects</a>
          <a className="button" href="#contact">Contact me</a>
        </div>
      </div>
      <div className="portrait">
        <img src={Portrait} alt="Danish Jamari in a navy fleece jacket, holding up a bright blue guitar" />
      </div>
    </div>
    <Strings />
  </section>
);

export default Hero;
