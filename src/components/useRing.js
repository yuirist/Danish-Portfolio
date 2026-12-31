import { useEffect, useRef } from 'react';
import prefersLessMotion from './prefersLessMotion';
import stringPath from './stringPath';

const RING_SECONDS = 2;

// Lets a string ring. y is the height of the string in its drawing and size is
// how far it swings. Returns a ref for the lines that draw the string, and a
// function that plucks it at a place from 0 (left end) to 1 (right end).
const useRing = (y, size) => {
  const lines = useRef([]);
  const frame = useRef();

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const ring = (place) => {
    if (prefersLessMotion()) return;
    const at = Math.min(Math.max(place, 0.05), 0.95);
    const start = performance.now();
    const draw = (now) => {
      const seconds = Math.max(0, now - start) / 1000;
      const done = seconds > RING_SECONDS;
      const path = stringPath(y, done ? null : { at, size }, seconds);
      lines.current.forEach((line) => line.setAttribute('d', path));
      if (!done) frame.current = requestAnimationFrame(draw);
    };
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(draw);
  };

  return [lines, ring];
};

export default useRing;
