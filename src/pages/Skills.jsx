import React from 'react';
import './Skills.css';
import HTML from '../assets/html.png';
import Flutter from '../assets/flutter.png';
import VSCode from '../assets/vscode.png';
import Figma from '../assets/figma.png';
import GitLogo from '../assets/git.png';
import GitHubLogo from '../assets/github.png';
import GMeet from '../assets/meet.png';
import Zoom from '../assets/zoom.webp';
import Canva from '../assets/canva.png';
import CSS from '../assets/css.png';
import JavaScript from '../assets/javascript.png';
import MySql from '../assets/mysqll.png';
import Firebase from '../assets/firebase.png';
import Teams from '../assets/TEAMS.png';
import Android from '../assets/androidstudio.png';
import Drawio from '../assets/drawio.png';
import Discord from '../assets/discord.png';
import Kotlin from '../assets/Kotlin_Icon.svg.png';

// Laid out like guitar tab, which has six lines: keep this at six groups.
const groups = [
  { name: 'Mobile', tools: { Flutter, Kotlin } },
  { name: 'Front-end', tools: { JavaScript, HTML5: HTML, CSS3: CSS } },
  { name: 'Back-end', tools: { MySQL: MySql, Firebase } },
  { name: 'Design', tools: { Figma, Canva, 'draw.io': Drawio } },
  {
    name: 'Dev tools',
    tools: {
      Git: GitLogo, GitHub: GitHubLogo, 'VS Code': VSCode, 'Android Studio': Android,
    },
  },
  {
    name: 'Communication',
    tools: {
      Discord, 'Microsoft Teams': Teams, 'Google Meet': GMeet, Zoom,
    },
  },
];

const Skills = () => (
  <section className="section wrap" id="skills">
    <h2>Skills</h2>
    <div className="tab">
      {groups.map(({ name, tools }) => (
        <div className="tab-row" key={name}>
          <h3>{name}</h3>
          <ul>
            {Object.entries(tools).map(([tool, icon]) => (
              <li key={tool}>
                <span>
                  <img src={icon} alt="" className={icon === MySql ? 'dark-icon' : undefined} />
                  {tool}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
