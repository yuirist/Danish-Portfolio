import React, { useEffect, useRef } from 'react';
import onFirstView from './onFirstView';
import stringPath from './stringPath';
import useRing from './useRing';
import './Divider.css';

// A guitar string across the whole page, between two sections. It rings when it
// comes into view and when the pointer crosses it.
const Divider = () => {
  const [lines, ring] = useRing(20, 8);
  const divider = useRef();

  // Empty list: ring only uses refs, so it never gets old.
  useEffect(() => onFirstView(divider.current, 1, () => ring(0.2)), []);

  return (
    <div
      className="divider"
      role="separator"
      ref={divider}
      onPointerEnter={({ clientX }) => ring(clientX / window.innerWidth)}
    >
      <svg viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
        {['core', 'winding'].map((part, i) => (
          <path
            key={part}
            ref={(line) => { lines.current[i] = line; }}
            className={`divider-${part}`}
            d={stringPath(20)}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  );
};

export default Divider;
