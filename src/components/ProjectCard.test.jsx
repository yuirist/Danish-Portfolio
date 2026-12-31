import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Projects from '../pages/Projects';

test('The Adi Co. has a video instead of a screenshot and waits for a visitor to play the video', () => {
  const { container } = render(<Projects />);
  const video = screen.getByLabelText(/The Adi Co. website/);
  expect(container.querySelectorAll('.project-video video')).toHaveLength(1);
  // The other projects without a screenshot are OrthoQ, which plays in a phone, and YUIRIST, which shows its YouTube videos.
  expect(container.querySelectorAll('.project-image img')).toHaveLength(screen.getAllByRole('article').length - 3);
  expect(video).toHaveAttribute('preload', 'none');
  expect(video).toHaveAttribute('playsinline');
  expect(video).not.toHaveAttribute('autoplay');
  expect(video).toHaveAttribute('poster', expect.stringContaining('.webp'));
  expect(screen.getByRole('link', { name: 'Visit the website' })).toHaveAttribute('href', 'https://theadico.pages.dev/');

  video.play = jest.fn().mockResolvedValue();
  fireEvent.click(screen.getByRole('button', { name: /Play walkthrough/ }));
  expect(video.play).toHaveBeenCalledTimes(1);
  expect(video).toHaveFocus();
  expect(video.controls).toBe(true);
});

test('the same player can expand and return to the card when native full screen is unavailable', () => {
  render(<Projects />);
  const video = screen.getByLabelText(/The Adi Co. website/);
  video.play = jest.fn().mockResolvedValue();
  video.getBoundingClientRect = () => ({ top: -300, bottom: -100 });
  video.scrollIntoView = jest.fn();
  fireEvent.click(screen.getByRole('button', { name: 'Full screen' }));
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
  fireEvent.click(screen.getByRole('button', { name: 'Full screen' }));
  expect(video.requestFullscreen).toHaveBeenCalledTimes(1);
  await waitFor(() => expect(screen.queryByRole('button', { name: 'Exit full screen' })).not.toBeInTheDocument());
});
