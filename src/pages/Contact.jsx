import React from 'react';
import './Contact.css';
import { linkedIn, youtube } from '../profileLinks';

const socials = [
  { ...linkedIn, icon: 'fa-linkedin' },
  { ...youtube, icon: 'fa-youtube' },
];

const Contact = () => (
  <section className="section wrap" id="contact">
    <h2 className="contact-title">Let&apos;s build something together.</h2>
    <div className="contact-body">
      <p className="lead">
        I&apos;m always interested in multimedia, video editing, mobile
        development, Flutter, UI/UX design and content creation.
      </p>
      <ul className="contact-links">
        {socials.map(({
          name, handle, url, icon,
        }) => (
          <li key={name}>
            <a href={url} target="_blank" rel="noreferrer">
              <i className={`fa-brands ${icon}`} aria-hidden="true" />
              <span>{name}</span>
              {' '}
              <span className="muted">{handle}</span>
              <i className="fa-solid fa-arrow-right contact-arrow" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Contact;
