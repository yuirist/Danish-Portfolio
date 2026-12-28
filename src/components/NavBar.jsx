import React, { useEffect, useState } from 'react';
import './NavBar.css';

// Education has no link of its own, because a seventh doesn't fit on a phone. It
// comes right after Experience.
const SECTIONS = ['about', 'experience', 'skills', 'projects', 'achievements', 'contact'];

// The section being read is the last one whose top has passed the upper part
// of the screen. The last section can be too short to get there, so the bottom
// of the page always counts as the last section.
const findActiveSection = () => {
  const { scrollHeight } = document.documentElement;
  if (window.innerHeight + window.scrollY >= scrollHeight - 2) {
    return SECTIONS[SECTIONS.length - 1];
  }
  return SECTIONS.filter((id) => (
    document.getElementById(id).getBoundingClientRect().top <= window.innerHeight * 0.4
  )).pop();
};

const NavBar = () => {
  const [active, setActive] = useState();

  useEffect(() => {
    const update = () => setActive(findActiveSection());
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header className="site-header">
      <a className="site-name" href="#home">Muhammad Danish Bin Jamari</a>
      <nav className="site-nav" aria-label="Sections">
        <ul>
          {SECTIONS.map((id) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{id}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;
