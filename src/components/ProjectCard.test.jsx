import React from 'react';
import {
  fireEvent, render, screen, waitFor, within,
} from '@testing-library/react';
import '@testing-library/jest-dom';
import Projects from '../pages/Projects';

const card = (name) => within(screen.getByRole('heading', { name }).closest('article'));

test('the phone apps come first, in pairs, and the other projects take the whole row', () => {
  const { container } = render(<Projects />);
  const names = (cards) => [...cards].map((item) => within(item).getByRole('heading').textContent);
  expect(names(container.querySelectorAll('.project'))).toEqual(['OrthoQ', 'VINTRADE', '313A kg', 'June’s Parcel', 'The Adi Co.', 'YUIRIST']);
  expect(names(container.querySelectorAll('.project.is-app'))).toEqual(['OrthoQ', 'VINTRADE', '313A kg', 'June’s Parcel']);
});

test.each(['OrthoQ', 'VINTRADE', '313A kg', 'June’s Parcel'])('%s plays in a phone, with steps to choose from', (name) => {
  render(<Projects />);
  expect(card(name).getByLabelText(new RegExp(`The ${name} app on a phone`))).toHaveAttribute('poster', expect.stringContaining('.webp'));
  expect(within(card(name).getByRole('list', { name: `Steps in the ${name} video` })).getAllByRole('button').length).toBeGreaterThan(6);
  expect(card(name).getByRole('button', { name: `Play the ${name} video` })).toBeInTheDocument();
});

test('The Adi Co. has a video instead of a screenshot and waits for a visitor to play it', () => {
  render(<Projects />);
  const video = card('The Adi Co.').getByLabelText(/The Adi Co. website on a laptop/);
  expect(card('The Adi Co.').queryByRole('img')).not.toBeInTheDocument();
  expect(video).toHaveAttribute('preload', 'none');
  expect(video).toHaveAttribute('playsinline');
  expect(video).not.toHaveAttribute('autoplay');
  expect(video).toHaveAttribute('poster', expect.stringContaining('.webp'));

  video.play = jest.fn().mockResolvedValue();
  fireEvent.click(card('The Adi Co.').getByRole('button', { name: /Play walkthrough/ }));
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
