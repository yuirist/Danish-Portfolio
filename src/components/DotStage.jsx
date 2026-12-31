import React, { useEffect, useRef } from 'react';
import { GRID } from './logoDots';
import onFirstView from './onFirstView';
import prefersLessMotion from './prefersLessMotion';

// Empty dots around the logo, so flying dots aren't cut off at its edge. The
// size of .dot-stage in Skills.css counts on this number.
const MARGIN = 5;
const SIZE = 840;
const STEP = SIZE / (GRID + 2 * MARGIN);
// Every dot hangs on its own spring. Distances are in dots, times in seconds.
const PULL = 110;
const DRAG = 12;
const REACH = 5;
const PUSH = 700;
const DUST = [58, 50, 44];

const makeDust = (count) => Array.from({ length: count }, () => ({
  x: Math.random() * (GRID - 1),
  y: Math.random() * (GRID - 1),
  speedX: 0,
  speedY: 0,
  pull: PULL * (0.7 + Math.random() * 0.6),
  color: DUST,
}));

// Moves one dot for a short time and tells whether it is still on its way.
const move = (dot, finger, time) => {
  if (dot.wait > 0) {
    dot.wait -= time;
    return true;
  }
  let forceX = (dot.goal.x - dot.x) * dot.pull - dot.speedX * DRAG;
  let forceY = (dot.goal.y - dot.y) * dot.pull - dot.speedY * DRAG;
  if (finger) {
    const x = dot.x - finger.x;
    const y = dot.y - finger.y;
    const distance = Math.hypot(x, y) || 0.01;
    if (distance < REACH) {
      const push = (PUSH * (1 - distance / REACH)) / distance;
      forceX += x * push;
      forceY += y * push;
    }
  }
  dot.speedX += forceX * time;
  dot.speedY += forceY * time;
  dot.x += dot.speedX * time;
  dot.y += dot.speedY * time;

  const isFast = Math.abs(dot.speedX) + Math.abs(dot.speedY) > 0.05;
  const isAway = Math.abs(dot.goal.x - dot.x) + Math.abs(dot.goal.y - dot.y) > 0.03;
  const isFading = dot.color.some((part, i) => Math.abs(dot.goal.color[i] - part) > 2);
  const blend = isFading ? Math.min(time * 7, 1) : 1;
  dot.color = dot.color.map((part, i) => part + (dot.goal.color[i] - part) * blend);
  return isFast || isFading || (isAway && !finger);
};

// The large logo. When another one is picked, the same dots fly to their new
// places. count is the number of dots in the largest logo.
const DotStage = ({ dots, count }) => {
  const canvas = useRef();
  const flying = useRef([]);
  const finger = useRef(null);
  const isSeen = useRef(false);
  const frame = useRef();

  // Dots with nearly the same colour are drawn together. Slow phones need that,
  // because filling every dot on its own takes too long.
  const draw = () => {
    const context = canvas.current.getContext('2d');
    const groups = new Map();
    flying.current.forEach((dot) => {
      const key = dot.color.map((part) => Math.min(Math.round(part / 6) * 6, 255)).join(',');
      if (groups.has(key)) groups.get(key).push(dot);
      else groups.set(key, [dot]);
    });
    context.clearRect(0, 0, SIZE, SIZE);
    groups.forEach((group, key) => {
      context.fillStyle = `rgb(${key})`;
      context.beginPath();
      group.forEach((dot) => {
        const x = (dot.x + MARGIN + 0.5) * STEP;
        const y = (dot.y + MARGIN + 0.5) * STEP;
        context.moveTo(x + STEP * 0.4, y);
        context.arc(x, y, STEP * 0.4, 0, 2 * Math.PI);
      });
      context.fill();
    });
  };

  const run = () => {
    if (frame.current || !isSeen.current) return;
    let last;
    const tick = (now) => {
      // The first step needs a real length too. With no time, nothing moves and
      // the animation would stop at once.
      const time = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;
      const busy = flying.current.filter((dot) => move(dot, finger.current, time)).length;
      draw();
      frame.current = busy ? requestAnimationFrame(tick) : null;
    };
    frame.current = requestAnimationFrame(tick);
  };

  // The dots wait like dust until the logo is on screen.
  useEffect(() => {
    const stopWaiting = onFirstView(canvas.current, 0.6, () => {
      isSeen.current = true;
      run();
    });
    return () => {
      stopWaiting();
      cancelAnimationFrame(frame.current);
      frame.current = null;
    };
    // Empty list: run only uses refs, so it never gets old.
  }, []);

  // A smaller logo needs fewer dots. Some then share a place, so no dot has to
  // appear or disappear.
  useEffect(() => {
    if (!flying.current.length) flying.current = makeDust(count);
    flying.current.forEach((dot, i) => {
      dot.goal = dots[Math.floor((i * dots.length) / count)];
      dot.wait = Math.random() * 0.18;
      if (prefersLessMotion()) Object.assign(dot, dot.goal, { wait: 0 });
    });
    draw();
    if (!prefersLessMotion()) run();
  }, [dots, count]);

  const place = ({ clientX, clientY }) => {
    const box = canvas.current.getBoundingClientRect();
    const scale = SIZE / STEP / box.width;
    return {
      x: (clientX - box.left) * scale - MARGIN - 0.5,
      y: (clientY - box.top) * scale - MARGIN - 0.5,
    };
  };

  const onPointerMove = (event) => {
    if (prefersLessMotion()) return;
    finger.current = place(event);
    run();
  };

  // A press throws all dots away from the finger. The springs bring them back.
  const onPointerDown = (event) => {
    if (prefersLessMotion()) return;
    const from = place(event);
    flying.current.forEach((dot) => {
      const x = dot.x - from.x;
      const y = dot.y - from.y;
      const speed = 140 / (Math.hypot(x, y) + 3);
      dot.speedX += x * speed;
      dot.speedY += y * speed;
    });
    run();
  };

  const onPointerGone = () => {
    finger.current = null;
    run();
  };

  return (
    <canvas
      ref={canvas}
      className="dot-stage"
      width={SIZE}
      height={SIZE}
      aria-hidden="true"
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onPointerLeave={onPointerGone}
      onPointerCancel={onPointerGone}
    />
  );
};

export default DotStage;
