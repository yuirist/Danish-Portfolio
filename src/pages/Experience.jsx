import React from 'react';
import './Experience.css';

const work = [
  {
    title: 'Force app update',
    text: 'Built a check that runs when the app opens. If an update is required, users see a screen that takes them to the app store.',
  },
  {
    title: 'API migration',
    text: 'Moved five membership apps to a new API server and tested each one, so existing features kept working.',
  },
  {
    title: 'Build script',
    text: 'Wrote a Dart script so every APK, AAB and iOS build is made the same way. It asks for the build type and environment, then uses the matching env file.',
  },
  {
    title: 'OTP by email',
    text: 'Added email as a second way to get the OTP in an e-commerce app, so users can still sign up or reset a password when the SMS doesn’t arrive.',
  },
  {
    title: 'Buy Again',
    text: 'My own initiative for an e-commerce app: a button on the order page that puts past items back in the cart, so customers don’t have to search for each one.',
  },
  {
    title: 'Other work',
    text: 'Added price labels that businesses can change, let guest members redeem reward points, fixed bugs and improved layouts across several apps.',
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
