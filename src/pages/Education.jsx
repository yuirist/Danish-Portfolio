import React from 'react';
import './Education.css';
import SdarLogo from '../assets/logo-sdar.webp';
import KmmLogo from '../assets/logo-kmm.webp';
import UthmLogo from '../assets/logo-uthm.webp';

const schools = [
  {
    logo: SdarLogo,
    name: 'Sekolah Dato’ Abdul Razak',
    years: '2016 – 2020',
    detail: 'Secondary school, Seremban',
  },
  {
    logo: KmmLogo,
    name: 'Kolej Matrikulasi Melaka',
    years: '2021 – 2023',
    detail: 'Matriculation (pre-university)',
  },
  {
    logo: UthmLogo,
    name: 'Universiti Tun Hussein Onn Malaysia',
    years: '2024 – 2026',
    detail: 'Computer Science (Web Technology)',
  },
];

const Education = () => (
  <section className="section wrap" id="education">
    <h2>Education</h2>
    <ol className="education-list">
      {schools.map(({
        logo, name, years, detail,
      }) => (
        <li key={name}>
          <img src={logo} alt="" />
          <div className="education-text">
            <p className="education-years">{years}</p>
            <h3>{name}</h3>
            <p className="muted">{detail}</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default Education;
