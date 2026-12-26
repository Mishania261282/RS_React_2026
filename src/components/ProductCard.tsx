import { addToCart } from '../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import type { Product } from '../types/shop';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const quantity = useAppSelector(
    (state) => state.cart.items.find((item) => item.product.id === product.id)?.quantity ?? 0,
  );

  return (
    <article className="card">
      <img className="card-image" src={product.image} alt={product.title} />
      <h2 className="card-title">{product.title}</h2>
      <p className="card-price">${product.price.toFixed(2)}</p>
      <button type="button" onClick={() => dispatch(addToCart(product))}>
        {quantity > 0 ? `Add to cart (${quantity})` : 'Add to cart'}
      </button>
    </article>
  );
}
