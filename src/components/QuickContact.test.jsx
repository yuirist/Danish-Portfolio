import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import QuickContact from './QuickContact';

test('the avatar toggles the three public profiles, each in a new tab', () => {
  render(<QuickContact />);
  const button = screen.getByRole('button', { name: 'Open contact links' });
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  const links = screen.getAllByRole('link');
  expect(links.map((link) => link.href)).toEqual([
    'https://www.youtube.com/@Yuirist',
    'https://www.linkedin.com/in/muhammad-danish-bin-jamari-608444291/',
    'https://yuirist.vercel.app/',
  ]);
  links.forEach((link) => expect(link).toHaveAttribute('target', '_blank'));
  fireEvent.click(button);
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});

test('keyboard users can reach the links and return to the avatar with Escape', () => {
  render(<QuickContact />);
  userEvent.tab();
  const button = screen.getByRole('button');
  expect(button).toHaveFocus();
  fireEvent.click(button);
  userEvent.tab();
  const firstLink = screen.getByRole('link', { name: /YouTube/ });
  expect(firstLink).toHaveFocus();
  fireEvent.keyDown(firstLink, { key: 'Escape' });
  expect(screen.getByRole('button', { name: 'Open contact links' })).toHaveFocus();
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});

test('clicking outside dismisses the links', () => {
  render(<QuickContact />);
  const button = screen.getByRole('button');
  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  fireEvent.pointerDown(document.body);
  expect(button).toHaveAttribute('aria-expanded', 'false');
});
