import React, { useEffect, useRef, useState } from 'react';
import './Education.css';
import stringPath from '../components/stringPath';
import { ReactComponent as SdarCampus } from '../assets/campus-sdar.svg';
import { ReactComponent as KmmCampus } from '../assets/campus-kmm.svg';
import { ReactComponent as UthmCampus } from '../assets/campus-uthm.svg';
import FormalFace from '../assets/me-formal.webp';
import CurrentFace from '../assets/me-now.webp';
import SdarLogo from '../assets/logo-sdar.webp';
import KmmLogo from '../assets/logo-kmm.webp';
import UthmLogo from '../assets/logo-uthm.webp';

// face is the photo that the marker shows while it stands at that school.
const schools = [
  {
    id: 'sdar',
    Campus: SdarCampus,
    face: FormalFace,
    logo: SdarLogo,
    years: '2016 – 2020',
    name: 'Sekolah Dato’ Abdul Razak',
    place: 'Seremban, Negeri Sembilan',
    course: 'Science stream',
    story: 'My secondary school, and where my path in science began.',
  },
  {
    id: 'kmm',
    Campus: KmmCampus,
    face: FormalFace,
    logo: KmmLogo,
    years: '2021 – 2023',
    name: 'Kolej Matrikulasi Melaka',
    place: 'Masjid Tanah, Melaka',
    course: 'Science stream',
    story: 'My pre-university college. I stayed with science here, then chose computer science for my degree.',
  },
  {
    id: 'uthm',
    Campus: UthmCampus,
    face: CurrentFace,
    logo: UthmLogo,
    years: '2024 – 2026',
    name: 'Universiti Tun Hussein Onn Malaysia',
    place: 'Parit Raja, Johor',
    course: 'Computer Science (Web Technology)',
    story: 'My university. Here I built OrthoQ for my final-year project, led my faculty’s volleyball team to gold and played lead guitar in a band.',
  },
];

const LAST = schools.length - 1;
const FACES = [FormalFace, CurrentFace];
const REST_MS = 2200;
const RING_SECONDS = 2;

const prefersLessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Education = () => {
  // Before the map is on screen, stop is -1: every light is off and the marker
  // is hidden.
  const [{ from, stop }, setPlace] = useState({ from: -1, stop: -1 });
  const map = useRef();
  const marker = useRef();
  const tabs = useRef([]);
  const strings = useRef([]);
  const watcher = useRef();
  const timers = useRef([]);
  const frame = useRef();
  const touch = useRef();

  const here = Math.max(stop, 0);
  const hops = Math.max(Math.abs(here - Math.max(from, 0)), 1);
  const walkMs = 500 + hops * 450;

  const walkTo = (next) => setPlace((place) => ({ from: place.stop, stop: next }));

  // The first time the map is on screen, the marker walks the whole path by
  // itself. It ends at the university, which matters most to visitors.
  useEffect(() => {
    if (prefersLessMotion()) {
      walkTo(LAST);
      return undefined;
    }
    watcher.current = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.current.disconnect();
      timers.current = schools.map((_, i) => setTimeout(() => walkTo(i), i * REST_MS));
    }, { threshold: 0.7 });
    watcher.current.observe(map.current);
    return () => {
      watcher.current.disconnect();
      timers.current.forEach(clearTimeout);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  // The string rings where the marker lands, like the strings on the first screen.
  const ring = () => {
    const string = strings.current[0].getBoundingClientRect();
    const face = marker.current.getBoundingClientRect();
    const at = (face.left + face.width / 2 - string.left) / string.width;
    const start = performance.now();
    const draw = (now) => {
      const seconds = Math.max(0, now - start) / 1000;
      const done = seconds > RING_SECONDS;
      const path = stringPath(10, done ? null : { at, size: 5 }, seconds);
      strings.current.forEach((line) => line.setAttribute('d', path));
      if (!done) frame.current = requestAnimationFrame(draw);
    };
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(draw);
  };

  // CSS moves the marker sideways. This adds the drop at the start and one hop
  // for every place it passes.
  useEffect(() => {
    if (stop < 0 || prefersLessMotion()) return;
    const tilt = Math.sign(stop - from) * 8;
    const animation = from < 0
      ? marker.current.animate([
        { transform: 'translateY(-6rem)', opacity: 0, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)' },
        { transform: 'none', opacity: 1 },
      ], { duration: 550 })
      : marker.current.animate([
        { transform: 'none', easing: 'cubic-bezier(0.2, 0.6, 0.4, 1)' },
        { transform: `translateY(-3rem) rotate(${tilt}deg)`, easing: 'cubic-bezier(0.6, 0, 0.8, 0.4)' },
        { transform: 'none' },
      ], { duration: walkMs / hops, iterations: hops });
    animation.onfinish = ring;
    // from, hops and walkMs always change together with stop.
  }, [from, stop, hops, walkMs]);

  const choose = (next) => {
    if (next < 0 || next > LAST) return;
    watcher.current?.disconnect();
    timers.current.forEach(clearTimeout);
    walkTo(next);
  };

  const onKeyDown = (event) => {
    const next = {
      ArrowRight: here + 1, ArrowLeft: here - 1, Home: 0, End: LAST,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next);
    // The browser would scroll the next building into view itself and fight
    // with the sideways move on phones.
    tabs.current[next]?.focus({ preventScroll: true });
  };

  const onTouchStart = ({ touches: [{ clientX, clientY }] }) => {
    touch.current = { x: clientX, y: clientY };
  };

  const onTouchEnd = ({ changedTouches: [{ clientX, clientY }] }) => {
    const x = clientX - touch.current.x;
    const y = clientY - touch.current.y;
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) choose(here + (x < 0 ? 1 : -1));
  };

  const lightState = (i) => {
    if (i > stop) return '';
    return i === stop ? 'is-lit is-here' : 'is-lit';
  };

  return (
    <section className="section wrap" id="education">
      <div className="journey-head">
        <h2>Education</h2>
        <p className="muted">
          Follow my path from school to university. Choose a building, or press Next.
        </p>
      </div>
      <div className="journey" style={{ '--stop': here, '--walk': `${walkMs}ms` }}>
        <div className="journey-view" ref={map} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className="journey-track">
            <div className="journey-stops" role="tablist" aria-label="Schools" onKeyDown={onKeyDown}>
              {schools.map(({
                id, Campus, years, name,
              }, i) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`school-${id}`}
                  className={`stop ${lightState(i)}`}
                  aria-selected={i === here}
                  aria-controls={`school-${id}-panel`}
                  tabIndex={i === here ? 0 : -1}
                  ref={(tab) => { tabs.current[i] = tab; }}
                  onClick={() => choose(i)}
                >
                  <Campus className="campus" aria-hidden="true" />
                  <span className="stop-years">{years}</span>
                  <span className="stop-name">{name}</span>
                </button>
              ))}
            </div>
            <div className="journey-ground" aria-hidden="true">
              {['ahead', 'behind'].map((part, i) => (
                <svg key={part} className={`journey-string string-${part}`} viewBox="0 0 1000 20" preserveAspectRatio="none">
                  <path ref={(line) => { strings.current[i] = line; }} d={stringPath(10)} vectorEffect="non-scaling-stroke" />
                </svg>
              ))}
            </div>
            <div className={`journey-me ${stop < 0 ? 'is-waiting' : ''}`} aria-hidden="true">
              <div className="marker" ref={marker}>
                {FACES.map((face) => (
                  <img key={face} src={face} alt="" className={face === schools[here].face ? 'is-shown' : undefined} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="journey-card">
          <div className="journey-panels">
            {schools.map(({
              id, logo, course, place, story,
            }, i) => (
              <div
                key={id}
                role="tabpanel"
                id={`school-${id}-panel`}
                aria-labelledby={`school-${id}`}
                className={`journey-panel ${i === here ? 'is-shown' : ''}`}
              >
                <img src={logo} alt="" />
                <div>
                  <h3>{course}</h3>
                  <p className="journey-place">{place}</p>
                </div>
                <p className="journey-story">{story}</p>
              </div>
            ))}
          </div>
          <div className="journey-moves">
            <button type="button" className="button journey-back" disabled={here === 0} onClick={() => choose(here - 1)}>
              Back
            </button>
            <button type="button" className="button button-main" onClick={() => choose(here === LAST ? 0 : here + 1)}>
              {here === LAST ? 'Start again' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
