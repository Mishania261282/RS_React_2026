import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { ThemeProvider } from './context/ThemeContext';

describe('App', () => {
  it('renders the starting heading', () => {
    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>,
    );

    expect(screen.getByRole('heading', { name: /mini-shop/iu })).toBeInTheDocument();
  });
});
