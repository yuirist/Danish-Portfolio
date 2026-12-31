import React from 'react';
import {
  fireEvent, render, screen, waitFor, within,
} from '@testing-library/react';
import '@testing-library/jest-dom';
import Projects from '../pages/Projects';

const card = (name) => within(screen.getByRole('heading', { name }).closest('article'));

test.each([
  ['The Adi Co.', /The Adi Co. website on a laptop/],
  ['313A kg', /The 313A kg app on a phone/],
])('%s has a video instead of a screenshot and waits for a visitor to play the video', (name, description) => {
  const { container } = render(<Projects />);
  const video = card(name).getByLabelText(description);
  expect(container.querySelectorAll('.project-video video')).toHaveLength(2);
  // The other projects without a screenshot are OrthoQ and VINTRADE, which play in a phone, and YUIRIST, which shows its YouTube videos.
  expect(container.querySelectorAll('.project-image img')).toHaveLength(screen.getAllByRole('article').length - 5);
  expect(video).toHaveAttribute('preload', 'none');
  expect(video).toHaveAttribute('playsinline');
  expect(video).not.toHaveAttribute('autoplay');
  expect(video).toHaveAttribute('poster', expect.stringContaining('.webp'));

  video.play = jest.fn().mockResolvedValue();
  fireEvent.click(card(name).getByRole('button', { name: /Play walkthrough/ }));
  expect(video.play).toHaveBeenCalledTimes(1);
  expect(video).toHaveFocus();
  expect(video.controls).toBe(true);
});

test('The Adi Co. links to its website', () => {
  render(<Projects />);
  expect(card('The Adi Co.').getByRole('link', { name: 'Visit the website' })).toHaveAttribute('href', 'https://theadico.pages.dev/');
});

test('the same player can expand and return to the card when native full screen is unavailable', () => {
  render(<Projects />);
  const video = screen.getByLabelText(/The Adi Co. website/);
  video.play = jest.fn().mockResolvedValue();
  video.getBoundingClientRect = () => ({ top: -300, bottom: -100 });
  video.scrollIntoView = jest.fn();
  fireEvent.click(card('The Adi Co.').getByRole('button', { name: 'Full screen' }));
  expect(video.play).toHaveBeenCalledTimes(1);
  expect(video.scrollIntoView).toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'Exit full screen' })).toBeInTheDocument();
  fireEvent.keyDown(video, { key: 'Escape' });
  expect(screen.queryByRole('button', { name: 'Exit full screen' })).not.toBeInTheDocument();
  expect(video.controls).toBe(true);
});

test('native full screen takes over when supported', async () => {
  render(<Projects />);
  const video = screen.getByLabelText(/The Adi Co. website/);
  video.play = jest.fn().mockResolvedValue();
  video.requestFullscreen = jest.fn().mockResolvedValue();
  fireEvent.click(card('The Adi Co.').getByRole('button', { name: 'Full screen' }));
  expect(video.requestFullscreen).toHaveBeenCalledTimes(1);
  await waitFor(() => expect(screen.queryByRole('button', { name: 'Exit full screen' })).not.toBeInTheDocument());
});
