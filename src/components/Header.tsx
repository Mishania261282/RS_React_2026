import { Link } from 'react-router';
import { selectCartCount } from '../store/cartSlice';
import { useAppSelector } from '../store/hooks';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const cartCount = useAppSelector(selectCartCount);

  return (
    <header className="header">
      <nav className="nav">
        <Link to="/">Catalog</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
      </nav>
      <ThemeToggle />
    </header>
  );
}
