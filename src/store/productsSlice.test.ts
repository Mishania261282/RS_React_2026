import { describe, expect, it } from 'vitest';
import type { Product } from '../types/shop';
import { loadProducts, productsReducer } from './productsSlice';

const sampleProduct: Product = {
  id: 1,
  title: 'Backpack',
  price: 19.99,
  description: 'Everyday backpack',
  category: 'bags',
  image: 'https://example.com',
};

describe('productsSlice', () => {
  it('handles pending, fulfilled and rejected states', () => {
    const initial = { items: [], status: 'not-loaded' as const, error: null };

    const loading = productsReducer(initial, loadProducts.pending('req-1'));
    expect(loading.status).toBe('loading');

    const loaded = productsReducer(loading, loadProducts.fulfilled([sampleProduct], 'req-1'));
    expect(loaded.status).toBe('succeeded');
    expect(loaded.items).toEqual([sampleProduct]);

    const failed = productsReducer(
      loading,
      loadProducts.rejected(new Error('Network error'), 'req-1'),
    );
    expect(failed.status).toBe('failed');
    expect(failed.error).toBe('Network error');
  });
});
