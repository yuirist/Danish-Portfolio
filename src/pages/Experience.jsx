import React from 'react';
import './Experience.css';
import ForceUpdate from '../assets/force-update.webp';
import BuildType from '../assets/build-type.webp';
import BuildEnvironment from '../assets/build-environment.webp';

// images is optional. Two images are shown as two steps, linked by a line.
const work = [
  {
    title: 'Force app update',
    text: 'Built a check that runs when the app opens. If an update is required, users see a screen that takes them to the app store.',
    images: [
      { src: ForceUpdate, alt: 'Phone screen that says “Update Required”, with an “Update Now” button' },
    ],
  },
  {
    title: 'Build script',
    text: 'Wrote a Dart script so every APK, AAB and iOS build is made the same way. It asks for the build type and environment, then uses the matching env file.',
    images: [
      { src: BuildType, alt: 'Step 1 in the terminal: the script asks for the build, APK, AAB or iOS' },
      { src: BuildEnvironment, alt: 'Step 2: the script asks for the environment, then builds the APK with that env file' },
    ],
  },
  {
    title: 'OTP by email',
    text: 'Added email as a second way to get the OTP in an e-commerce app, so users can still sign up or reset a password when the SMS doesn’t arrive.',
  },
  {
    title: 'Buy Again',
    text: 'My own initiative for an e-commerce app: a button on the order page that puts past items back in the cart, so customers don’t have to search for each one.',
  },
];

const Experience = () => (
  <section className="section wrap" id="experience">
    <div className="section-head">
      <h2>Experience</h2>
      <div>
        <p className="experience-dates">August 2026 – present</p>
        <h3 className="experience-role">Mobile Developer Intern at XeerSoft Sdn Bhd</h3>
        <p className="lead">
          I develop and maintain mobile apps for clients with Flutter and Dart,
          including e-commerce, loyalty, inventory and employee attendance apps.
        </p>
      </div>
    </div>
    <ul className="experience-work">
      {work.map(({ title, text, images }) => (
        <li key={title} className={images ? undefined : 'experience-text-only'}>
          {images && (
            <div className={`experience-media ${images.length > 1 ? 'experience-steps' : 'experience-phone'}`}>
              {images.map(({ src, alt }) => (
                <div key={src}>
                  <img src={src} alt={alt} loading="lazy" />
                </div>
              ))}
            </div>
          )}
          <h4>{title}</h4>
          <p className="muted">{text}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default Experience;
