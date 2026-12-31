import React, { useState } from 'react';
import './Skills.css';
import DotLogo from '../components/DotLogo';
import DotStage from '../components/DotStage';
import { logoDots } from '../components/logoDots';
import skillLogos from './skillLogos';

const skills = [
  { id: 'flutter', name: 'Flutter', use: 'Mobile apps at XeerSoft, and my own OrthoQ and VINTRADE.' },
  { id: 'kotlin', name: 'Kotlin', use: 'Native Android apps.' },
  { id: 'javascript', name: 'JavaScript', use: 'This website, The Adi Co. and 313A kg.' },
  { id: 'html5', name: 'HTML5', use: 'The structure of my websites.' },
  { id: 'css3', name: 'CSS3', use: 'The layout, colours and movement of my websites.' },
  { id: 'mysql', name: 'MySQL', use: 'Databases for websites.' },
  { id: 'firebase', name: 'Firebase', use: 'Sign-in, data and files in OrthoQ and VINTRADE.' },
  { id: 'figma', name: 'Figma', use: 'Designing screens before I build them.' },
  { id: 'canva', name: 'Canva', use: 'Slides and graphics.' },
  { id: 'claude', name: 'Claude', use: 'Planning, writing and checking code with AI.' },
  { id: 'codex', name: 'Codex', use: 'Writing code with AI.' },
  { id: 'openbot', name: 'OpenBot', use: 'AI agents that help with my projects.' },
].map((skill) => ({ ...skill, dots: logoDots(skillLogos[skill.id]) }));

const MOST_DOTS = Math.max(...skills.map(({ dots }) => dots.length));

const Skills = () => {
  const [picked, setPicked] = useState(skills[0]);

  return (
    <section className="section wrap" id="skills">
      <div className="section-top">
        <h2>Skills</h2>
        <p className="muted">Press any logo to see where I use it.</p>
      </div>
      <div className="skills">
        <div className="skill-picked">
          <DotStage dots={picked.dots} count={MOST_DOTS} />
          <div aria-live="polite">
            <h3>{picked.name}</h3>
            <p className="muted">{picked.use}</p>
          </div>
        </div>
        <ul className="skill-grid">
          {skills.map((skill) => (
            <li key={skill.id}>
              <button type="button" aria-pressed={skill === picked} onClick={() => setPicked(skill)}>
                <DotLogo dots={skill.dots} />
                {skill.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
