import React from 'react';
import './About.css';

const softSkills = [
  'Leadership',
  'Teamwork',
  'Communication',
  'Problem solving',
  'Time management',
  'Adaptability',
];

const About = () => (
  <section className="section section-head wrap" id="about">
    <h2>About</h2>
    <div>
      <p className="lead">
        I&apos;m a software developer focused on Flutter, mobile apps, web
        technologies and AI-powered features. I&apos;m studying Computer
        Science (Web Technology) at Universiti Tun Hussein Onn Malaysia (UTHM).
      </p>
      <p className="about-more muted">
        For my final-year project, I built OrthoQ, a clinic appointment app
        with a chatbot that uses Google Gemini. I also design interfaces, edit
        videos and play fingerstyle guitar on my YouTube channel, Yuirist.
      </p>
      <h3 className="soft-skills-title">Soft skills</h3>
      <ul className="soft-skills">
        {softSkills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </div>
  </section>
);

export default About;
