import React from 'react';
import './Experience.css';

const work = [
  {
    title: 'API migration',
    text: 'Moved five membership apps to a new API server and tested each one, so existing features kept working.',
  },
  {
    title: 'Email OTP',
    text: 'Added email as an alternative to SMS for sign-up and password reset, and a password check when users change their email address.',
  },
  {
    title: 'App update check',
    text: 'Built a feature that checks the app version when it opens and sends users to the app store if they need to update.',
  },
  {
    title: 'Inventory labels',
    text: 'Added product price labels that each business can change to fit its needs.',
  },
  {
    title: 'Loyalty points for guests',
    text: 'Made it possible for guest members to redeem reward points in an e-commerce app.',
  },
  {
    title: 'Bug fixes and UI',
    text: 'Fixed reported bugs and improved layouts, fonts and the way information is shown across several apps.',
  },
];

const Experience = () => (
  <section className="section section-head wrap" id="experience">
    <h2>Experience</h2>
    <div>
      <p className="experience-dates">August 2026 – present</p>
      <h3 className="experience-role">Mobile Developer Intern at XeerSoft Sdn Bhd</h3>
      <p className="lead">
        I develop and maintain mobile apps for clients with Flutter and Dart,
        including e-commerce, loyalty, inventory and employee attendance apps.
      </p>
      <ul className="experience-work">
        {work.map(({ title, text }) => (
          <li key={title}>
            <h4>{title}</h4>
            <p className="muted">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Experience;
