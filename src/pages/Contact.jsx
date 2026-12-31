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
        I am a software developer and videographer available for freelance
        website builds, mobile &amp; web apps, AI automation and content
        creation. Let&apos;s connect.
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
