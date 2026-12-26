import { useEffect } from 'react';
import { ProductCard } from '../components/ProductCard';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadProducts } from '../store/productsSlice';

export function CatalogPage() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (status === 'not-loaded') {
      void dispatch(loadProducts());
    }
  }, [dispatch, status]);

  if (status === 'not-loaded' || status === 'loading') {
    return <p>Loading products...</p>;
  }

  if (status === 'failed') {
    return (
      <div>
        <p>{error ?? 'Could not load products.'}</p>
        <button type="button" onClick={() => void dispatch(loadProducts())}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <section>
      <h1>Catalog</h1>
      <div className="grid">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
