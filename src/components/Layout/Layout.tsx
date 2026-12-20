import { useState, type ReactNode } from 'react';
import { NavLink } from 'react-router';
import { ErrorBoundary } from '../ErrorBoundary/ErrorBoundary';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

const getLinkClass = ({ isActive }: { isActive: boolean }) =>
  `${styles.link} ${isActive ? styles.activeLink : ''}`;

export function Layout({ children }: LayoutProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={`${styles.wrapper} ${theme === 'dark' ? styles.dark : ''}`}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <nav className={styles.nav} aria-label="Main navigation">
            <NavLink to="/characters?page=1" className={getLinkClass}>
              Characters
            </NavLink>
            <NavLink to="/about" className={getLinkClass}>
              About
            </NavLink>
          </nav>

          <button type="button" className={styles.themeButton} onClick={toggleTheme}>
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <ErrorBoundary>{children}</ErrorBoundary>
      </main>
    </div>
  );
}
