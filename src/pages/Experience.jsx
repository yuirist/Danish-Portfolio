import React from 'react';
import './Experience.css';
import ForceUpdate from '../assets/force-update.webp';
import BuildType from '../assets/build-type.webp';
import BuildEnvironment from '../assets/build-environment.webp';
import OtpLogin from '../assets/otp-login.webp';
import OtpEmail from '../assets/otp-email.webp';
import OtpCode from '../assets/otp-code.webp';
import BuyAgainOrder from '../assets/buy-again-order.webp';
import BuyAgainSheet from '../assets/buy-again-sheet.webp';

// layout: "phone" is one screen, "steps" go from top to bottom, and "flow" goes
// from left to right over the full width. Steps and flows are linked by a line.
const work = [
  {
    title: 'Implement force app update',
    text: 'Built a check that runs when the app opens. If an update is required, users see a screen that takes them to the app store.',
    layout: 'phone',
    images: [
      { src: ForceUpdate, alt: 'Phone screen that says “Update Required”, with an “Update Now” button' },
    ],
  },
  {
    title: 'Automate creation of APK, AAB and iOS builds',
    text: 'Wrote a Dart script so every APK, AAB and iOS build is made the same way. It asks for the build type and environment, then uses the matching env file.',
    layout: 'steps',
    images: [
      { src: BuildType, alt: 'Step 1 in the terminal: the script asks for the build, APK, AAB or iOS' },
      { src: BuildEnvironment, alt: 'Step 2: the script asks for the environment, then builds the APK with that env file' },
    ],
  },
  {
    title: 'Implement OTP by email',
    text: 'Added email as a second way to get the OTP in an e-commerce app, so users can still sign up or reset a password when the SMS doesn’t arrive.',
    layout: 'flow',
    images: [
      { src: OtpLogin, alt: 'Step 1: a screen to reset the password by SMS, with a new link to reset it by email' },
      { src: OtpEmail, alt: 'Step 2: a form for the phone number and email, with a “Get OTP by email” button' },
      { src: OtpCode, alt: 'Step 3: a message that the OTP was sent by email, with a field to enter it' },
    ],
  },
  {
    title: 'Implement “Buy Again” feature',
    text: 'My own initiative for an e-commerce app: customers can pick items from a past order and check out again, so they don’t have to search for each one.',
    layout: 'flow',
    images: [
      { src: BuyAgainOrder, alt: 'Step 1: a past order with a “Buy Again” button' },
      { src: BuyAgainSheet, alt: 'Step 2: a “Buy Again” list to choose items and quantities, with a “Check out” button' },
    ],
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
      {work.map(({
        title, text, layout, images,
      }) => (
        <li key={title} className={`experience-${layout}`}>
          <div className="experience-media">
            {images.map(({ src, alt }) => (
              <div key={src}>
                <img src={src} alt={alt} loading="lazy" />
              </div>
            ))}
          </div>
          <h4>{title}</h4>
          <p className="muted">{text}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default Experience;
