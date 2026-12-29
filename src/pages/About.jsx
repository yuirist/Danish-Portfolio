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
        I am a software developer and videographer. I have a passion for
        creating mobile apps, websites and videos that are useful. Whether I am
        building an app or editing a video, my goal is to make something that is
        clear, simple and reliable.
      </p>
      <p className="about-more muted">
        I develop mobile apps with Flutter and Dart. I have experience in adding
        new features, connecting apps to APIs and solving problems as part of a
        development team. I also work on AI automation, which uses AI to make
        repeated tasks faster and easier.
      </p>
      <p className="about-more muted">
        In my free time, I film and edit videos and play fingerstyle guitar. I
        share my covers on my YouTube channel, Yuirist.
      </p>
      <h3 className="soft-skills-title">Soft skills</h3>
      <ul className="soft-skills">
        {softSkills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </div>
  </section>
);

export default About;
