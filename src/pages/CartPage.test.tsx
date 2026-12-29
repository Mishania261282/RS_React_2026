import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { cartReducer } from '../store/cartSlice';
import type { Product } from '../types/shop';
import { CartPage } from './CartPage';

const sampleBag: Product = {
  id: 9,
  title: 'Canvas Bag',
  price: 15,
  description: 'Light bag',
  category: 'bags',
  image: 'https://example.com',
};

function mountCart(quantity: number) {
  const testStore = configureStore({
    reducer: { cart: cartReducer },
    preloadedState: {
      cart: {
        items: quantity > 0 ? [{ product: sampleBag, quantity }] : [],
      },
    },
  });

  return render(
    <Provider store={testStore}>
      <MemoryRouter>
        <CartPage />
      </MemoryRouter>
    </Provider>,
  );
}

describe('CartPage', () => {
  it('updates item quantity and total price', () => {
    mountCart(2);

    expect(screen.getByText('Total: $30.00')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /increase quantity/iu }));
    expect(screen.getByText('Total: $45.00')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /decrease quantity/iu }));
    expect(screen.getByText('Total: $30.00')).toBeInTheDocument();
  });

  it('removes an item and clears the cart', () => {
    mountCart(1);

    fireEvent.click(screen.getByRole('button', { name: /remove/iu }));
    expect(screen.getByText(/your cart is empty/iu)).toBeInTheDocument();
  });
});
