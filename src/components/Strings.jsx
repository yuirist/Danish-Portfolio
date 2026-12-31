import React, { useEffect, useRef, useState } from 'react';
import pluckSound from './pluckSound';
import prefersLessMotion from './prefersLessMotion';
import stringPath from './stringPath';
import './Strings.css';

// Top to bottom in the order guitar tab is written, thinnest string first.
// The notes are DADGAD, a fingerstyle tuning, so any strum sounds like a chord.
const STRINGS = [
  { gauge: 1, note: 293.66 },
  { gauge: 1.4, note: 220 },
  { gauge: 1.8, note: 196 },
  { gauge: 2.4, note: 146.83 },
  { gauge: 3, note: 110 },
  { gauge: 3.6, note: 73.42 },
];
const GAP = 22;
const HEIGHT = GAP * STRINGS.length;
const RING_SECONDS = 2.5;

const stringY = (index) => GAP * (index + 0.5);

const Strings = () => {
  const [soundOn, setSoundOn] = useState(false);
  const paths = useRef([]);
  const plucks = useRef([]);
  const frame = useRef();
  const lastY = useRef(null);

  const draw = (now) => {
    let ringing = false;
    plucks.current.forEach((pluck, i) => {
      if (!pluck) return;
      const seconds = Math.max(0, now - pluck.start) / 1000;
      const done = seconds > RING_SECONDS;
      if (done) plucks.current[i] = null;
      ringing = ringing || !done;
      paths.current[i].setAttribute('d', stringPath(stringY(i), done ? null : pluck, seconds));
      paths.current[i].classList.toggle('is-ringing', seconds < 0.4);
    });
    frame.current = ringing ? requestAnimationFrame(draw) : null;
  };

  const pluckString = (index, at, size, withSound = soundOn) => {
    if (withSound) pluckSound(STRINGS[index].note);
    if (prefersLessMotion()) return;
    plucks.current[index] = {
      at: Math.min(Math.max(at, 0.05), 0.95),
      size,
      start: performance.now(),
    };
    if (!frame.current) frame.current = requestAnimationFrame(draw);
  };

  // From the thickest string to the thinnest, like a downstroke. The first one
  // doesn't wait, because Safari only starts sound inside the click itself.
  const strum = (withSound) => STRINGS.map((_, i) => {
    const pluck = () => pluckString(i, 0.3, 9, withSound);
    const delay = (STRINGS.length - 1 - i) * 55;
    return delay ? setTimeout(pluck, delay) : pluck();
  });

  useEffect(() => {
    let strums = [];
    const start = setTimeout(() => { strums = strum(false); }, 600);
    return () => {
      [start, ...strums].forEach(clearTimeout);
      cancelAnimationFrame(frame.current);
      frame.current = null;
    };
    // Empty list: strum only once, when the page opens.
  }, []);

  // Plucks every string between the last pointer position and this one, so a
  // fast swipe doesn't skip any.
  const onPointerMove = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const y = event.clientY - box.top;
    const from = lastY.current ?? (y < HEIGHT / 2 ? 0 : HEIGHT);
    STRINGS.forEach((_, i) => {
      if ((from < stringY(i)) !== (y < stringY(i))) {
        const size = Math.min(4 + Math.abs(y - from) / 3, 10);
        pluckString(i, (event.clientX - box.left) / box.width, size);
      }
    });
    lastY.current = y;
  };

  const onPointerDown = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const y = event.clientY - box.top;
    const nearest = Math.min(Math.max(Math.floor(y / GAP), 0), STRINGS.length - 1);
    pluckString(nearest, (event.clientX - box.left) / box.width, 9);
    lastY.current = y;
  };

  const onPointerLeave = (event) => {
    if (lastY.current !== null) onPointerMove(event);
    lastY.current = null;
  };

  const toggleSound = () => {
    setSoundOn(!soundOn);
    if (!soundOn) strum(true);
  };

  return (
    <div className="strings">
      <svg
        className="strings-svg"
        viewBox={`0 0 1000 ${HEIGHT}`}
        height={HEIGHT}
        preserveAspectRatio="none"
        aria-hidden="true"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {STRINGS.map(({ gauge, note }, i) => (
          <path
            key={note}
            ref={(path) => { paths.current[i] = path; }}
            d={stringPath(stringY(i))}
            strokeWidth={gauge}
            vectorEffect="non-scaling-stroke"
            className={i < 3 ? 'string-plain' : 'string-wound'}
          />
        ))}
      </svg>
      <div className="wrap">
        <button type="button" className="sound-button" onClick={toggleSound}>
          <i className={`fa-solid ${soundOn ? 'fa-volume-high' : 'fa-volume-xmark'}`} aria-hidden="true" />
          {soundOn ? 'Turn off string sound' : 'Turn on string sound'}
        </button>
      </div>
    </div>
  );
};

export default Strings;
