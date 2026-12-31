import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import PhoneTour from './PhoneTour';

const steps = [
  { at: 0, title: 'Sign in', text: 'First text' },
  { at: 4, title: 'Book a visit', text: 'Second text' },
  { at: 10, title: 'Follow the visit', text: 'Third text' },
];

const show = () => {
  const play = jest.fn().mockResolvedValue();
  window.HTMLMediaElement.prototype.play = play;
  render(<PhoneTour src="app.mp4" poster="app.webp" description="The app" heading="How it works" steps={steps} />);
  return { video: screen.getByLabelText('The app'), play };
};

const step = (name) => screen.getByRole('button', { name: new RegExp(name) });

test('the video starts by itself when it is in view', () => {
  window.matchMedia = () => ({ matches: false });
  expect(show().play).toHaveBeenCalledTimes(1);
});

test('the video waits for the visitor when their device asks for less motion', () => {
  window.matchMedia = () => ({ matches: true });
  const { play } = show();
  expect(play).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Play: How it works' }));
  expect(play).toHaveBeenCalledTimes(1);
});

test('choosing a step jumps to its part of the video', () => {
  const { video, play } = show();
  fireEvent.click(step('Follow the visit'));
  expect(video.currentTime).toBeCloseTo(10, 1);
  expect(play).toHaveBeenCalled();
  expect(step('Follow the visit')).toHaveAttribute('aria-current', 'step');
});

test('the list follows the video', () => {
  const { video } = show();
  video.currentTime = 7;
  fireEvent.timeUpdate(video);
  expect(step('Book a visit')).toHaveAttribute('aria-current', 'step');
  expect(step('Sign in')).not.toHaveAttribute('aria-current');
});

test('full screen shows the browser’s own controls until it closes', () => {
  document.fullscreenEnabled = true;
  const { video } = show();
  video.requestFullscreen = jest.fn().mockResolvedValue();
  fireEvent.click(screen.getByRole('button', { name: 'Full screen: How it works' }));
  expect(video.requestFullscreen).toHaveBeenCalledTimes(1);

  document.fullscreenElement = video;
  fireEvent(video, new Event('fullscreenchange'));
  expect(video.controls).toBe(true);
  document.fullscreenElement = null;
  fireEvent(video, new Event('fullscreenchange'));
  expect(video.controls).toBe(false);
  document.fullscreenEnabled = undefined;
});

test('a browser without full screen gets no button for it', () => {
  show();
  expect(screen.queryByRole('button', { name: /Full screen/ })).not.toBeInTheDocument();
});
