import React from 'react';
import './Achievements.css';
import VolleyballImage from '../assets/danishvolleyball.jpg';
import GuitarImage from '../assets/guitardanish.jpg';
import MusicImage from '../assets/musicdanish.jpg';
import SulamImage from '../assets/sulamdanish.jpg';
import FutsalImage from '../assets/futsaldanish.jpg';
import BandImage from '../assets/banddanish.jpg';

const achievements = [
  {
    image: VolleyballImage,
    imageAlt: 'The faculty volleyball team in matching jerseys on the court',
    title: 'Gold medal in SAF volleyball',
    role: 'Faculty team lead',
    summary: 'Led my faculty’s team to gold at Sukan Antara Fakulti, the UTHM Inter-Faculty Sports Championship. The strategy, communication and conflict-resolution skills I built there now help me in agile software projects.',
  },
  {
    image: GuitarImage,
    imageAlt: 'A band with keyboard, bass, drums and electric guitar on stage at Malam Citra Budaya',
    title: 'Malam Citra Budaya',
    role: 'Team leader and lead guitarist',
    summary: 'Led the band from rehearsals to the live show. I coordinated the members, planned the rehearsal schedule and helped shape the musical arrangement.',
  },
  {
    image: MusicImage,
    imageAlt: 'Pupils, teachers and the event team sitting together in a school hall',
    title: 'Musical Explorace at SK Bukit Rahman',
    role: 'Team leader',
    summary: 'Planned the activities, shared out the tasks and handled all communication with the school, so the event ran smoothly.',
  },
  {
    image: SulamImage,
    imageAlt: 'The SULAM committee and students giving a thumbs up in a classroom',
    title: 'SULAM web development program',
    role: 'Committee member',
    summary: 'Helped primary school students build basic websites with Wix, through hands-on sessions and simple explanations of web design.',
  },
  {
    image: BandImage,
    imageAlt: 'Seven performers in front of the Jom Masuk U 2024 banner',
    title: 'Jom Masuk U/IPTA, Zon Selatan',
    role: 'Busking performer',
    summary: 'Trained for and played live busking performances with a group, in front of diverse public audiences.',
  },
  {
    image: FutsalImage,
    imageAlt: 'Players in white jerseys at the SDARA Futsal 2025 tournament',
    title: 'Futsal tournament at SDAR',
    role: 'Player',
    summary: 'Played for my team at Sekolah Dato’ Abdul Razak, a fast and competitive tournament that relied on clear communication on the court.',
  },
];

const Achievements = () => (
  <section className="section wrap" id="achievements">
    <div className="section-head">
      <h2>Achievements</h2>
      <p className="lead">
        At university I worked hard at my studies, aiming for second class
        upper honours, and stayed active in student clubs, organisations and
        activities outside the classroom.
      </p>
    </div>
    <ul className="achievement-list">
      {achievements.map(({
        image, imageAlt, title, role, summary,
      }) => (
        <li key={title}>
          <img src={image} alt={imageAlt} loading="lazy" />
          <h3>{title}</h3>
          <p className="achievement-role">{role}</p>
          <p className="muted">{summary}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default Achievements;
