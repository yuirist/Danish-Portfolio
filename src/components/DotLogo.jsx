import React, { useEffect, useRef } from 'react';
import { GRID } from './logoDots';

const SIZE = 192;
const STEP = SIZE / GRID;
const IVORY = [245, 238, 230];

const paint = (canvas, dots, colorOf) => {
  const context = canvas.getContext('2d');
  context.clearRect(0, 0, SIZE, SIZE);
  dots.forEach((dot) => {
    context.fillStyle = `rgb(${colorOf(dot).map(Math.round).join(',')})`;
    context.beginPath();
    context.arc((dot.x + 0.5) * STEP, (dot.y + 0.5) * STEP, STEP * 0.4, 0, 2 * Math.PI);
    context.fill();
  });
};

// The coloured logo lies on top of the grey one, so CSS can fade it in and out.
const DotLogo = ({ dots }) => {
  const plain = useRef();
  const coloured = useRef();

  useEffect(() => {
    // Grey dots get darker towards the bottom, like metal in the light.
    paint(
      plain.current,
      dots.filter(({ grey }) => grey),
      ({ y, grey }) => IVORY.map((part) => part * grey * (1 - (0.45 * y) / GRID)),
    );
    paint(coloured.current, dots, ({ color }) => color);
  }, [dots]);

  return (
    <span className="dot-logo" aria-hidden="true">
      <canvas ref={plain} width={SIZE} height={SIZE} />
      <canvas ref={coloured} width={SIZE} height={SIZE} />
    </span>
  );
};

export default DotLogo;
