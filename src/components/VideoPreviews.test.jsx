import React from 'react';
import { act, createEvent, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Projects from '../pages/Projects';

const mouseEnter = (element, pointerType) => {
  // React listens to pointerover for onPointerEnter, and jsdom has no pointerType.
  const event = createEvent.pointerOver(element);
  Object.defineProperty(event, 'pointerType', { value: pointerType });
  fireEvent(element, event);
};

let lessMotion;

beforeEach(() => {
  lessMotion = false;
  window.matchMedia = () => ({ matches: lessMotion });
  // jsdom doesn't have these two.
  HTMLElement.prototype.showModal = jest.fn(function show() { this.setAttribute('open', ''); });
  HTMLElement.prototype.close = jest.fn(function hide() { this.removeAttribute('open'); });
});

afterEach(() => {
  jest.useRealTimers();
  delete HTMLElement.prototype.showModal;
  delete HTMLElement.prototype.close;
});

test('YUIRIST shows four videos, loads no player yet and keeps both links', () => {
  const { container } = render(<Projects />);
  expect(screen.getAllByRole('button', { name: /^Watch / })).toHaveLength(4);
  expect(container.querySelector('iframe')).toBeNull();
  expect(screen.getByRole('link', { name: 'Watch on YouTube' })).toHaveAttribute('href', 'https://www.youtube.com/@Yuirist');
  expect(screen.getByRole('link', { name: 'Yuirist Link' })).toHaveAttribute('href', 'https://yuirist.vercel.app/');
});

test('a click opens the player, the arrows go round and closing removes the player', () => {
  render(<Projects />);
  fireEvent.click(screen.getByRole('button', { name: /^Watch Pasilyo/ }));
  expect(screen.getByTitle('Pasilyo').src).toContain('/embed/1cAaqm5KnGQ?');
  fireEvent.click(screen.getByRole('button', { name: 'Next video' }));
  expect(screen.getByTitle('Ada Titik-Titik di Ujung Doa')).toBeInTheDocument();
  expect(screen.getByText('1 of 4')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Previous video' }));
  expect(screen.getByText('4 of 4')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Close video' }));
  expect(screen.queryByTitle('Pasilyo')).not.toBeInTheDocument();
});

test('only a mouse starts the silent preview, and not when the visitor wants less motion', () => {
  jest.useFakeTimers();
  render(<Projects />);
  const card = screen.getByRole('button', { name: /^Watch Pasilyo/ });
  const preview = () => screen.queryByTitle('Preview without sound');
  const wait = () => act(() => { jest.advanceTimersByTime(300); });

  mouseEnter(card, 'touch');
  wait();
  expect(preview()).toBeNull();

  fireEvent.pointerOut(card);
  lessMotion = true;
  mouseEnter(card, 'mouse');
  wait();
  expect(preview()).toBeNull();

  fireEvent.pointerOut(card);
  lessMotion = false;
  mouseEnter(card, 'mouse');
  wait();
  expect(preview().src).toContain('mute=1');
  fireEvent.pointerOut(card);
  expect(preview()).toBeNull();
});
