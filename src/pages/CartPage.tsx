import { Link } from 'react-router';
import {
  addToCart,
  clearCart,
  decrementItem,
  removeFromCart,
  selectCartItems,
  selectCartTotal,
} from '../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import type { CartItem } from '../types/shop';

function CartItemRow({ item }: { item: CartItem }) {
  const dispatch = useAppDispatch();
  const { product, quantity } = item;

  return (
    <li className="cart-item">
      <div className="cart-info">
        <img className="cart-image" src={product.image} alt={product.title} />
        <h2>{product.title}</h2>
        <p>${product.price.toFixed(2)}</p>
      </div>
      <div className="cart-controls">
        <button
          type="button"
          aria-label={`Decrease quantity of ${product.title}`}
          onClick={() => dispatch(decrementItem(product.id))}
        >
          -
        </button>
        <span>{quantity}</span>
        <button
          type="button"
          aria-label={`Increase quantity of ${product.title}`}
          onClick={() => dispatch(addToCart(product))}
        >
          +
        </button>
        <button type="button" onClick={() => dispatch(removeFromCart(product.id))}>
          Remove
        </button>
      </div>
    </li>
  );
}

export function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);

  if (items.length === 0) {
    return (
      <section>
        <h1>Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/">Back to catalog</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Cart</h1>
      <ul className="cart-list">
        {items.map((item) => (
          <CartItemRow key={item.product.id} item={item} />
        ))}
      </ul>
      <p className="cart-total">Total: ${total.toFixed(2)}</p>
      <button type="button" onClick={() => dispatch(clearCart())}>
        Clear cart
      </button>
    </section>
  );
}
