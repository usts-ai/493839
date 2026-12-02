import React from 'react';

jest.mock('framer-motion', () => {
  const React = require('react');
  const identity = ({ children, ...props }: { children?: React.ReactNode }) =>
    React.createElement('div', props, children);
  const motion = new Proxy(
    {},
    {
      get: () => identity,
    }
  );
  return {
    __esModule: true,
    motion,
    AnimatePresence: identity,
    useScroll: () => ({ scrollY: { get: () => 0, onChange: () => () => undefined } }),
    useTransform: () => 0,
  };
});

import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche l application Clarte', () => {
  render(<App />);
  const elements = screen.getAllByText(/Clarté/i);
  expect(elements.length).toBeGreaterThan(0);
});
