import React from 'react';
import './Projects.css';
import ProjectCard from '../components/ProjectCard';
import { youtube, yuirist } from '../profileLinks';
import orthoqImage from '../assets/orthoqqq.jpg';
import vintradeImage from '../assets/vintrade.jpg';
import adiCoImage from '../assets/theadico.webp';
import juneParcelImage from '../assets/juneparcel.webp';
import weightTrackerImage from '../assets/313akg.webp';
import yuiristImage from '../assets/yuirist.png';

// imageColor is the background colour of the screenshot itself, or the colour to
// show behind a screenshot that has no background.
// links is optional: a list of { label, url }, shown as buttons.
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
    image: adiCoImage,
    imageAlt: 'The Adi Co. website: the cover on a computer, with a bride and groom in a dark hall, and the enquiry form on a phone',
    imageColor: '#74746c',
    name: 'The Adi Co.',
    summary: 'A website for a wedding photographer in Seremban, KL and Selangor. It reads like a wedding album, from engagement to maternity.',
    points: [
      'Planned the look around the photographer’s brand, with black and white from the logo and a layout like a photo album',
      'Couples can open album photos full screen, then swipe on a phone or use the arrow keys on a computer',
      'The enquiry form opens WhatsApp with the date, type of event and venue already filled in',
      'Each photo is saved in several sizes, so phones download a small one and large screens stay sharp',
    ],
    stack: ['HTML5', 'CSS', 'JavaScript', 'UI/UX Design', 'Cloudflare Pages'],
    links: [
      { label: 'Visit the website', url: 'https://theadico.pages.dev/' },
    ],
  },
  {
    image: juneParcelImage,
    imageAlt: 'Four June’s Parcel screens: empty list, adding a parcel, parcel details and a filtered list',
    imageColor: '#d48ca3',
    name: 'June’s Parcel',
    summary: 'A web app that keeps orders from TikTok, Shopee and other online shops in one place, so shoppers don’t miss a delivery.',
    points: [
      'Helped develop a progressive web app (PWA) where shoppers record orders and update each parcel’s status',
      'Helped build search by item name or parcel number, with shop and status filters that work together',
      'Stored order records and photos separately, and kept them linked during backup and recovery',
      'Used automated tests to check that parcel numbers stay correct after a deletion or a restored backup',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS', 'PWA', 'IndexedDB'],
  },
  {
    image: weightTrackerImage,
    imageAlt: 'Four 313A kg screens: home, private progress, family group and consistency challenge',
    imageColor: '#86b39b',
    name: '313A kg',
    summary: 'A weekly weight tracker for a private group of friends and family. It’s a web app that installs on a phone like a normal app.',
    points: [
      'Planned the features and privacy rules: members see each other’s latest weight, but goals, history and charts stay private',
      'Members join with a one-time invitation link and sign in with Google',
      'A friendly challenge ranks members by on-time check-ins, never by weight',
      'Automated tests check privacy, sign-in and scoring',
    ],
    stack: ['JavaScript', 'Node.js', 'PWA', 'Turso', 'Google Sign-In', 'Vercel'],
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
    links: [
      { label: 'Watch on YouTube', url: youtube.url },
      { label: 'Yuirist Link', url: yuirist.url },
    ],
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
