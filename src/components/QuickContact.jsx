import React, { useEffect, useRef, useState } from 'react';
import { youtube, linkedIn, yuirist } from '../profileLinks';
import avatar from '../assets/danish-contact.webp';
import './QuickContact.css';

const profiles = [
  {
    ...youtube,
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect x="1" y="5.5" width="30" height="21" rx="6" fill="#ff0033" />
        <path d="M13 11v10l8.5-5z" fill="white" />
      </svg>
    ),
  },
  {
    ...linkedIn,
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="3" fill="#0a66c2" />
        <circle cx="8.5" cy="8.5" r="2.3" fill="white" />
        <path fill="white" d="M6.5 12.5h4V26h-4zM13.5 12.5h3.9v1.8c.7-1.3 2.2-2.2 4.1-2.2 3.9 0 4.8 2.5 4.8 6V26h-4.1v-7c0-1.8-.3-3.4-2.2-3.4-2.1 0-2.4 1.7-2.4 3.4v7h-4.1z" />
      </svg>
    ),
  },
  {
    ...yuirist,
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="16" cy="16" r="13" />
        <ellipse cx="16" cy="16" rx="5.5" ry="13" />
        <path d="M4 11.5h24M4 20.5h24" />
      </svg>
    ),
  },
];

const QuickContact = () => {
  const [open, setOpen] = useState(false);
  const container = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const dismissOutside = (event) => {
      if (!container.current.contains(event.target)) setOpen(false);
    };
    const escape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current.focus({ preventScroll: true });
      }
    };
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('focusin', dismissOutside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('focusin', dismissOutside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div className="quick-contact" ref={container}>
      <button
        className="quick-trigger"
        ref={trigger}
        type="button"
        aria-label={open ? 'Close contact links' : 'Open contact links'}
        aria-expanded={open}
        aria-controls="quick-links"
        onClick={() => setOpen(!open)}
      >
        <img src={avatar} alt="" width="384" height="384" draggable="false" />
        <svg className="quick-bubble" viewBox="0 0 32 28" aria-hidden="true">
          <path fill="var(--amber)" d="M5 1h22q4 0 4 4v14q0 4-4 4H13l-7 5v-5H5q-4 0-4-4V5q0-4 4-4Z" />
          {open
            ? <path d="m11 7 10 10m0-10L11 17" stroke="black" strokeWidth="2.5" />
            : <path d="M7 10h4v4H7zm7 0h4v4h-4zm7 0h4v4h-4z" />}
        </svg>
      </button>
      <nav id="quick-links" className="quick-links" aria-label="Contact links" hidden={!open}>
        <p className="quick-title">
          <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M2 10v4M7 5v14M12 2v20M17 7v10M22 10v4" />
          </svg>
          Connect with Danish
        </p>
        {profiles.map(({ name, handle, url, icon }) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            {icon}
            <span>
              {name}
              <small>{handle}</small>
            </span>
            <svg className="quick-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M4 16 16 4M5 4h11v11" />
            </svg>
          </a>
        ))}
      </nav>
    </div>
  );
};

export default QuickContact;
