import React from 'react';
import './Hero.css';
import Strings from '../components/Strings';
import Portrait from '../assets/danish-profile.jpg';

const Hero = () => (
  <section className="hero" id="home">
    <div className="hero-grid wrap">
      <div className="hero-text">
        <h1>
          <span>Hi, I&apos;m Danish.</span>
          {' '}
          I build mobile apps, design interfaces and edit video.
        </h1>
        <p className="lead muted">
          I bring ideas to life through clean, reliable code and user-friendly
          design. I enjoy new challenges and working with others to deliver
          great results.
        </p>
        <div className="hero-actions">
          <a className="button button-main" href="#projects">See my projects</a>
          <a className="button" href="#contact">Contact me</a>
        </div>
      </div>
      <div className="portrait">
        <div className="portrait-photo">
          <img src={Portrait} alt="Danish Jamari, smiling, in a dark suit and tie" />
        </div>
      </div>
    </div>
    <Strings />
  </section>
);

export default Hero;
