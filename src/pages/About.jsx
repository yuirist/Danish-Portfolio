import React from 'react';
import './About.css';

const softSkills = [
  'Critical thinking',
  'Communication',
  'Teamwork',
  'Collaboration',
  'Creativity',
  'Leadership',
  'Problem solving',
  'Time management',
  'Emotional intelligence',
  'Adaptability',
];

const About = () => (
  <section className="section section-head wrap" id="about">
    <h2>About</h2>
    <div>
      <p className="lead">
        I&apos;m a Computer Science (Web Technology) graduate from Universiti
        Tun Hussein Onn Malaysia (UTHM). I&apos;m passionate about mobile app
        development, UI/UX design, video editing and content creation, and I
        focus on seamless digital experiences and engaging visual stories.
      </p>
      <h3 className="soft-skills-title">Soft skills</h3>
      <ul className="soft-skills">
        {softSkills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </div>
  </section>
);

export default About;
