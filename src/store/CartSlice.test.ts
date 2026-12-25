import { describe, expect, it } from 'vitest';
import type { Product } from '../types/shop';
import {
  addToCart,
  cartReducer,
  clearCart,
  decrementItem,
  removeFromCart,
  selectCartCount,
  selectCartTotal,
} from './cartSlice';

const sampleProduct: Product = {
  id: 1,
  title: 'Backpack',
  price: 19.99,
  description: 'Everyday backpack',
  category: 'bags',
  image: 'https://example.com',
};

describe('cartSlice', () => {
  it('adds a product and increments quantity on repeat add', () => {
    const first = cartReducer({ items: [] }, addToCart(sampleProduct));
    expect(first.items).toEqual([{ product: sampleProduct, quantity: 1 }]);

    const second = cartReducer(first, addToCart(sampleProduct));
    expect(second.items[0].quantity).toBe(2);
  });

  it('decrements quantity and removes the item at zero', () => {
    const state = { items: [{ product: sampleProduct, quantity: 2 }] };

    const afterOne = cartReducer(state, decrementItem(1));
    expect(afterOne.items[0].quantity).toBe(1);

    const afterTwo = cartReducer(afterOne, decrementItem(1));
    expect(afterTwo.items).toEqual([]);
  });

  it('removes an item and clears the cart', () => {
    const state = { items: [{ product: sampleProduct, quantity: 3 }] };

    expect(cartReducer(state, removeFromCart(1)).items).toEqual([]);
    expect(cartReducer(state, clearCart()).items).toEqual([]);
  });

  it('calculates total count and total price accurately', () => {
    const cartState = {
      cart: {
        items: [
          { product: sampleProduct, quantity: 2 },
          { product: { ...sampleProduct, id: 2, price: 0.02 }, quantity: 1 },
        ],
      },
    };

    expect(selectCartCount(cartState)).toBe(3);
    expect(selectCartTotal(cartState)).toBe(40);
  });
});
