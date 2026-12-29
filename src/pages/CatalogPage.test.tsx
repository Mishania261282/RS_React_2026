import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cartReducer } from '../store/cartSlice';
import { productsReducer } from '../store/productsSlice';
import { CatalogPage } from './CatalogPage';

const cup = {
  id: 3,
  title: 'Mug',
  price: 12,
  description: 'Ceramic mug',
  category: 'home',
  image: 'https://example.com',
};
function mountCatalog() {
  const s = configureStore({
    reducer: { products: productsReducer, cart: cartReducer },
  });
  return render(
    <Provider store={s}>
      <CatalogPage />
    </Provider>,
  );
}
describe('CatalogPage', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('loads items and adds one to cart', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve([cup]) })),
    );
    mountCatalog();
    expect(await screen.findByText('Mug')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /add to cart/iu }));
    expect(screen.getByRole('button', { name: /add to cart \(1\)/iu })).toBeInTheDocument();
  });
  it('shows retry button when request fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve({ ok: false, json: Promise.resolve([]) })),
    );
    mountCatalog();
    expect(await screen.findByRole('button', { name: /retry/iu })).toBeInTheDocument();
  });
});
