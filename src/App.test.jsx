import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Caybara dashboard', () => {
  render(<App />);
  expect(screen.getByText(/Good morning/i)).toBeDefined();
  expect(screen.getByText(/Today's care/i)).toBeDefined();
});
