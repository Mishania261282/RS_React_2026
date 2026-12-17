import { useState, type SubmitEvent } from 'react';
import type { Units } from '../../types/weather';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  units: Units;
  isLoading: boolean;
  onSearch: (city: string) => void;
  onUnitsChange: (units: Units) => void;
}

export function SearchBar({ units, isLoading, onSearch, onUnitsChange }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      onSearch(trimmed);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.input}
        placeholder="Enter city name (e.g., Minsk)..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="City name"
      />

      <button type="submit" className={styles.button} disabled={isLoading || !query.trim()}>
        {isLoading ? 'Searching...' : 'Search'}
      </button>

      <fieldset className={styles.unitsGroup} aria-label="Temperature units">
        <button
          type="button"
          className={`${styles.unitButton} ${units === 'metric' ? styles.activeUnit : ''}`}
          onClick={() => onUnitsChange('metric')}
        >
          °C
        </button>
        <button
          type="button"
          className={`${styles.unitButton} ${units === 'imperial' ? styles.activeUnit : ''}`}
          onClick={() => onUnitsChange('imperial')}
        >
          °F
        </button>
      </fieldset>
    </form>
  );
}
