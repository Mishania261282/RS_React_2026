import { ThemeProvider } from './context/ThemeContext';
import { ThemeToggle } from './components/ThemeToggle';

export function App() {
  return (
    <ThemeProvider>
      <main>
        <h1>Mini-shop</h1>
        <ThemeToggle />
      </main>
    </ThemeProvider>
  );
}
