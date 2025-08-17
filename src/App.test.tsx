import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders React Components Demo title', () => {
    render(<App />);
    const titleElement = screen.getByText(/React Components Demo/i);
    expect(titleElement).toBeInTheDocument();
  });
});
