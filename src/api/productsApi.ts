import type { Product } from '../types/shop';

const PRODUCTS_URL = 'https://fakestoreapi.com/products';

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(PRODUCTS_URL);
  if (!response.ok) {
    throw new Error('Could not load products. Please try again.');
  }
  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new TypeError('Unexpected products response format.');
  }
  return data as Product[];
}
