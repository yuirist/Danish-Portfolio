import React from 'react';
import './Projects.css';
import ProjectCard from '../components/ProjectCard';
import { youtube, yuirist } from '../profileLinks';
import orthoqImage from '../assets/orthoqqq.jpg';
import vintradeImage from '../assets/vintrade.jpg';
import adiCoTour from '../assets/theadico-tour.mp4';
import adiCoPoster from '../assets/theadico-tour.webp';
import juneParcelImage from '../assets/juneparcel.webp';
import weightTrackerImage from '../assets/313akg.webp';
import titikTitikCover from '../assets/yuirist-titik-titik.webp';
import kotaIniCover from '../assets/yuirist-kota-ini.webp';
import creepCover from '../assets/yuirist-creep.webp';
import pasilyoCover from '../assets/yuirist-pasilyo.webp';

// imageColor is the background colour of the screenshot itself, or the colour to
// show behind a screenshot that has no background.
// videos replaces the screenshot with previews of YouTube videos. id is the last
// part of the video's youtu.be link.
// points is optional: a list of short facts, shown as bullet points.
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
    image: juneParcelImage,
    imageAlt: 'Four June’s Parcel screens: empty list, adding a parcel, parcel details and a filtered list',
    imageColor: '#d48ca3',
    name: 'June’s Parcel',
    summary: 'The objective was to keep orders from TikTok, Shopee and other online shops in one place, so shoppers can see each parcel’s status and don’t miss a delivery. I helped develop the app.',
    stack: ['JavaScript', 'HTML5', 'CSS', 'PWA', 'IndexedDB'],
  },
  {
    image: weightTrackerImage,
    imageAlt: 'Four 313A kg screens: home, private progress, family group and consistency challenge',
    imageColor: '#86b39b',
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
