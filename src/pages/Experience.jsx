import React, { useState } from 'react';
import { flushSync } from 'react-dom';
import './Experience.css';
import ForceUpdate from '../assets/force-update.webp';
import BuildType from '../assets/build-type.webp';
import BuildEnvironment from '../assets/build-environment.webp';
import OtpLogin from '../assets/otp-login.webp';
import OtpEmail from '../assets/otp-email.webp';
import OtpCode from '../assets/otp-code.webp';
import BuyAgainOrder from '../assets/buy-again-order.webp';
import BuyAgainSheet from '../assets/buy-again-sheet.webp';

// layout: "phones" go from left to right and "terminals" from top to bottom. When
// a point has more than one picture, they are steps and a line links them.
// \u2011 is a hyphen that keeps e-commerce on one line.
const work = [
  {
    title: 'Implement force app update',
    text: 'Built a check that runs when the app opens. If an update is required, users see a screen that takes them to the app store.',
    layout: 'phones',
    images: [
      { src: ForceUpdate, alt: 'Phone screen that says “Update Required”, with an “Update Now” button' },
    ],
  },
  {
    title: 'Automate creation of APK, AAB and iOS builds',
    text: 'Wrote a Dart script so every APK, AAB and iOS build is made the same way. It asks for the build type and environment, then uses the matching env file.',
    layout: 'terminals',
    images: [
      { src: BuildType, alt: 'Step 1 in the terminal: the script asks for the build, APK, AAB or iOS' },
      { src: BuildEnvironment, alt: 'Step 2: the script asks for the environment, then builds the APK with that env file' },
    ],
  },
  {
    title: 'Implement OTP by email',
    text: 'Added email as a second way to get the OTP in an e\u2011commerce app, so users can still sign up or reset a password when the SMS doesn’t arrive.',
    layout: 'phones',
    images: [
      { src: OtpLogin, alt: 'Step 1: a screen to reset the password by SMS, with a new link to reset it by email' },
      { src: OtpEmail, alt: 'Step 2: a form for the phone number and email, with a “Get OTP by email” button' },
      { src: OtpCode, alt: 'Step 3: a message that the OTP was sent by email, with a field to enter it' },
    ],
  },
  {
    title: 'Implement “Buy Again” feature',
    text: 'My own initiative for an e\u2011commerce app: customers can pick items from a past order and check out again, so they don’t have to search for each one.',
    layout: 'phones',
    images: [
      { src: BuyAgainOrder, alt: 'Step 1: a past order with a “Buy Again” button' },
      { src: BuyAgainSheet, alt: 'Step 2: a “Buy Again” list to choose items and quantities, with a “Check out” button' },
    ],
  },
];

// All the work is listed, and the pictures of the picked one show: next to the
// list on a wide screen, and under its text on a narrow one.
const Experience = () => {
  const [picked, setPicked] = useState(0);

  // On a narrow screen, the pictures that close can be above the title that was
  // pressed. The page moves along, so that title stays under the finger.
  const pick = ({ currentTarget: button }, next) => {
    const { top } = button.getBoundingClientRect();
    flushSync(() => setPicked(next));
    const moved = button.getBoundingClientRect().top - top;
    if (moved) window.scrollBy({ top: moved, behavior: 'instant' });
  };

  return (
    <section className="section wrap" id="experience">
      <div className="section-head">
        <h2>Experience</h2>
        <div>
          <h3 className="experience-role">Mobile Developer Intern at XeerSoft Sdn Bhd</h3>
          <p className="experience-dates">August 2026 – present</p>
          <p>
            I develop and maintain mobile apps for clients with Flutter and Dart,
            including e&#8209;commerce, loyalty, inventory and employee attendance apps.
          </p>
        </div>
      </div>
      <ul className="experience-work">
        {work.map(({
          title, text, layout, images,
        }, i) => (
          <li key={title} className={i === picked ? 'is-picked' : ''}>
            <div className="experience-point">
              <h4>
                <button
                  type="button"
                  aria-expanded={i === picked}
                  aria-controls={`experience-media-${i}`}
                  onClick={(event) => pick(event, i)}
                >
                  {title}
                </button>
              </h4>
              <p>{text}</p>
            </div>
            <div className={`experience-media experience-${layout}`} id={`experience-media-${i}`}>
              {images.map(({ src, alt }) => (
                <div key={src}>
                  <img src={src} alt={alt} loading="lazy" />
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Experience;
