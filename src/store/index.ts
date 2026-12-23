import { configureStore } from '@reduxjs/toolkit';
import { saveCartItems } from '../utils/cartStorage';
import { cartReducer } from './cartSlice';
import { productsReducer } from './productsSlice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
});

store.subscribe(() => {
  saveCartItems(store.getState().cart.items);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
