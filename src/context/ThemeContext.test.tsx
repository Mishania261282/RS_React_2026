import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeToggle } from '../components/ThemeToggle';
import { ThemeProvider } from './ThemeContext';

describe('ThemeContext', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('switches between light and dark themes and saves to localStorage', () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    expect(document.documentElement.dataset.theme).toBe('light');

    fireEvent.click(screen.getByRole('button', { name: /switch to dark/iu }));

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem('mini-shop-theme')).toBe('dark');
    expect(screen.getByRole('button', { name: /switch to light/iu })).toBeInTheDocument();
  });

  it('throws an error when useTheme is called outside ThemeProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<ThemeToggle />)).toThrow('useTheme must be used inside ThemeProvider');

    spy.mockRestore();
  });
});
