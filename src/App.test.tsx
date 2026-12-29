import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { ThemeProvider } from './context/ThemeContext';
import { store } from './store';

describe('App', () => {
  it('renders the catalog page', () => {
    render(
      <ThemeProvider>
        <Provider store={store}>
          <MemoryRouter>
            <App />
          </MemoryRouter>
        </Provider>
      </ThemeProvider>,
    );

    expect(screen.getByRole('link', { name: /catalog/iu })).toBeInTheDocument();
  });
});
