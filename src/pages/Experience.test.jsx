import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Experience from './Experience';

const opened = () => screen.getAllByRole('button', { expanded: true }).map(({ textContent }) => textContent);

test('shows the pictures of one work at a time, starting with the first', () => {
  render(<Experience />);
  expect(opened()).toEqual(['Implement force app update']);

  const otp = screen.getByRole('button', { name: 'Implement OTP by email' });
  fireEvent.click(otp);
  expect(opened()).toEqual(['Implement OTP by email']);
  expect(document.getElementById(otp.getAttribute('aria-controls')).querySelectorAll('img')).toHaveLength(3);

  // Pressing the open one again keeps it open, so the picture panel is never empty.
  fireEvent.click(otp);
  expect(opened()).toEqual(['Implement OTP by email']);
});
