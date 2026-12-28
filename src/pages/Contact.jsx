import React from 'react';
import './Contact.css';

// Add a line here to show another link, such as GitHub.
const socials = [
  {
    name: 'LinkedIn',
    handle: 'Danish Jamari',
    url: 'https://www.linkedin.com/in/muhammad-danish-bin-jamari-608444291/',
    icon: 'fa-linkedin',
  },
  {
    name: 'YouTube',
    handle: '@Yuirist',
    url: 'https://www.youtube.com/@Yuirist',
    icon: 'fa-youtube',
  },
  {
    name: 'Instagram',
    handle: '@_dnishj',
    url: 'https://instagram.com/_dnishj/profilecard/?igsh=bXU3cjkwdHprbWVt',
    icon: 'fa-instagram',
  },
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
