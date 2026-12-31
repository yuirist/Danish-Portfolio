import React from 'react';
import './Projects.css';
import ProjectCard from '../components/ProjectCard';
import { youtube, yuirist } from '../profileLinks';
import orthoqTour from './orthoqTour';
import vintradeTour from './vintradeTour';
import adiCoTour from '../assets/theadico-tour.mp4';
import adiCoPoster from '../assets/theadico-tour.webp';
import juneParcelTour from '../assets/juneparcel-tour.mp4';
import juneParcelPoster from '../assets/juneparcel-tour.webp';
import weightTrackerTour from '../assets/313akg-tour.mp4';
import weightTrackerPoster from '../assets/313akg-tour.webp';
import titikTitikCover from '../assets/yuirist-titik-titik.webp';
import kotaIniCover from '../assets/yuirist-kota-ini.webp';
import creepCover from '../assets/yuirist-creep.webp';
import pasilyoCover from '../assets/yuirist-pasilyo.webp';

// imageColor is the background colour of the screenshot itself, or the colour to
// show behind a screenshot that has no background.
// tour replaces the screenshot with a phone that plays the app step by step.
// walkthrough replaces the screenshot with a video that waits for the visitor to
// play it. phone is for an upright video of a phone.
// videos replaces the screenshot with previews of YouTube videos. id is the last
// part of the video's youtu.be link.
// points is optional: a list of short facts, shown as bullet points.
// links is optional: a list of { label, url }, shown as buttons.
const projects = [
  {
    tour: orthoqTour,
    name: 'OrthoQ',
    summary: 'The objective was to replace manual booking at Hospital Kajang’s orthopaedic clinic with a mobile app, so patients can book, follow and change their appointments without visiting or calling the department. This was my final-year project.',
    stack: ['Flutter', 'Dart', 'Firebase', 'Google Gemini', 'UI/UX Design'],
  },
  {
    tour: vintradeTour,
    name: 'VINTRADE',
    summary: 'The objective was to give UTHM students their own second-hand marketplace, so they can buy, sell and chat with each other on campus and give used items a second life.',
    stack: ['Flutter', 'Firebase', 'Mobile Development', 'UI/UX Design'],
  },
  {
    walkthrough: {
      src: adiCoTour,
      poster: adiCoPoster,
      duration: '0:38',
      description: 'The Adi Co. website on a laptop, from the cover and five albums through the full-screen photo viewer to the booking form.',
    },
    name: 'The Adi Co.',
    summary: 'The objective was to give a wedding photographer one place to show their work, so couples can browse real wedding albums and send a booking enquiry on WhatsApp in a few taps.',
    stack: ['HTML5', 'CSS', 'JavaScript', 'UI/UX Design', 'Cloudflare Pages'],
    links: [
      { label: 'Visit the website', url: 'https://theadico.pages.dev/' },
    ],
  },
  {
    walkthrough: {
      src: juneParcelTour,
      poster: juneParcelPoster,
      duration: '0:34',
      description: 'The June’s Parcel app on a phone, from adding a parcel through marking one as received with a photo to filtering, searching and saving a backup.',
      phone: true,
    },
    name: 'June’s Parcel',
    summary: 'The objective was to keep orders from TikTok, Shopee and other online shops in one place, so shoppers can see each parcel’s status and don’t miss a delivery. I helped develop the app.',
    stack: ['JavaScript', 'HTML5', 'CSS', 'PWA', 'IndexedDB'],
  },
  {
    walkthrough: {
      src: weightTrackerTour,
      poster: weightTrackerPoster,
      duration: '0:34',
      description: 'The 313A kg app on a phone, from adding this week’s weight through private progress and the family group to the challenge.',
      phone: true,
    },
    name: '313A kg',
    summary: 'The objective was to help a private group of friends and family check in on their weight every week, with a friendly challenge that rewards being on time, never the number on the scale.',
    stack: ['JavaScript', 'Node.js', 'PWA', 'Turso', 'Google Sign-In', 'Vercel'],
  },
  {
    videos: [
      { id: 'c7w9vzV2MCk', title: 'Ada Titik-Titik di Ujung Doa', time: '2:03', cover: titikTitikCover },
      { id: '8np4BxCf7Zg', title: 'Kota Ini Tak Sama Tanpamu', time: '2:42', cover: kotaIniCover },
      { id: 'E8hgWH-cT70', title: 'Creep, Orchestra Version', time: '2:07', cover: creepCover },
      { id: '1cAaqm5KnGQ', title: 'Pasilyo', time: '0:56', cover: pasilyoCover },
    ],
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
