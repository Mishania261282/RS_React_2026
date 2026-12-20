import { fireEvent, render, screen } from '@testing-library/react';
import { App } from './App';

describe('App routing and layout', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: () =>
        Promise.resolve({
          info: { count: 0, pages: 0, next: null, prev: null },
          results: [],
        }),
    } as Response);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('redirects from root to characters catalog and toggles theme', async () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    expect(screen.getByRole('navigation', { name: /main navigation/iu })).toBeInTheDocument();
    expect(await screen.findByText(/no characters found/iu)).toBeInTheDocument();

    const themeButton = screen.getByRole('button', { name: /dark mode/iu });
    fireEvent.click(themeButton);
    expect(screen.getByRole('button', { name: /light mode/iu })).toBeInTheDocument();
  });

  it('renders About page when navigating to /about', () => {
    window.history.pushState({}, '', '/about');
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /about rick and morty explorer/iu }),
    ).toBeInTheDocument();
  });

  it('renders 404 page on unknown route', () => {
    window.history.pushState({}, '', '/non-existent-route');
    render(<App />);

    expect(screen.getByRole('heading', { name: /404 — page not found/iu })).toBeInTheDocument();
  });
});
