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
    summary: 'My final-year project: an appointment app for orthopaedic outpatients, based on the manual booking process at Hospital Kajang.',
    points: [
      'Built a chatbot that checks the clinic’s FAQs first, then uses Google Gemini for step-by-step guidance',
      'Added specialist suggestions from symptoms described in English or Malay, with the reason shown',
      'Added referral letter upload, real-time doctor availability and rescheduling with staff approval',
      'Added email updates about rescheduling, and alerts when a doctor is delayed',
      'Designed and tested an easy-to-use interface for patients, staff and doctors',
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'Google Gemini', 'UI/UX Design'],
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
