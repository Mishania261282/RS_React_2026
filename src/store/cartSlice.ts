import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, Product } from '../types/shop';
import { loadCartItems } from '../utils/cartStorage';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: loadCartItems(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Product>) {
      const existing = state.items.find((item) => item.product.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ product: action.payload, quantity: 1 });
      }
    },
    decrementItem(state, action: PayloadAction<number>) {
      const existing = state.items.find((item) => item.product.id === action.payload);
      if (!existing) {
        return;
      }
      if (existing.quantity <= 1) {
        state.items = state.items.filter((item) => item.product.id !== action.payload);
      } else {
        existing.quantity -= 1;
      }
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.product.id !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, decrementItem, removeFromCart, clearCart } = cartSlice.actions;

export const cartReducer = cartSlice.reducer;

export const selectCartItems = (state: { cart: CartState }) => state.cart.items;

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0),
);

export const selectCartTotal = createSelector([selectCartItems], (items) => {
  const cents = items.reduce(
    (sum, item) => sum + Math.round(item.product.price * 100) * item.quantity,
    0,
  );
  return cents / 100;
});
