import React from 'react';
import './Projects.css';
import ProjectCard from '../components/ProjectCard';
import orthoqImage from '../assets/orthoqqq.jpg';
import vintradeImage from '../assets/vintrade.jpg';
import yuiristImage from '../assets/yuirist.png';

// imageColor is the background colour of the screenshot itself.
// link is optional: { label, url }.
const projects = [
  {
    image: orthoqImage,
    imageAlt: 'Four OrthoQ screens: patient login, home, choosing a doctor and registration',
    imageColor: '#b4b4b4',
    name: 'OrthoQ',
    summary: 'An appointment booking app for an orthopaedic outpatient clinic, built to make managing appointments more efficient.',
    points: [
      'Designed an easy-to-use interface for patients, staff and doctors',
      'Built doctor selection, referral letter upload and appointment tracking',
      'Tested it thoroughly for reliability, with the aim of shorter waiting times for patients',
    ],
    stack: ['Flutter', 'Firebase', 'Dart', 'UI/UX Design'],
  },
  {
    image: vintradeImage,
    imageAlt: 'Four VINTRADE screens: sign up, product feed, a guitar for sale and creating a listing',
    imageColor: '#9189c4',
    name: 'VINTRADE',
    summary: 'A second-hand marketplace for UTHM students. This mobile-first Android app encourages sustainable trading on campus.',
    points: [
      'Designed the interface around how university students buy and sell',
      'Built product listing, search and discovery, and secure data handling',
      'Tested the full system so second-hand deals stay quick and safe',
    ],
    stack: ['Flutter', 'Firebase', 'Mobile Development', 'UI/UX Design'],
  },
  {
    image: yuiristImage,
    imageAlt: 'The Yuirist YouTube channel page with four music cover videos',
    imageColor: '#fff',
    name: 'YUIRIST',
    summary: 'My YouTube channel for fingerstyle guitar, with original arrangements of popular songs performed indoors and outdoors.',
    points: [
      'Worked with vocalists on cover performances',
      'Handled everything from planning and recording to editing and uploading',
      'Built an audience through consistent, creative videos',
    ],
    stack: ['Video Editing', 'Audio Production', 'Content Strategy', 'Personal Branding'],
    link: { label: 'Watch on YouTube', url: 'https://www.youtube.com/@Yuirist' },
  },
];

const Projects = () => (
  <section className="section wrap" id="projects">
    <h2>Projects</h2>
    <div className="project-list">
      {projects.map((project) => <ProjectCard key={project.name} {...project} />)}
    </div>
  </section>
);

export default Projects;
