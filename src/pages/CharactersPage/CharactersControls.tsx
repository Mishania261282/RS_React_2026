import { useState, type SubmitEvent } from 'react';
import styles from './CharactersPage.module.css';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
}

interface CharactersControlsProps extends PaginationProps {
  initialSearch: string;
  onSearchSubmit: (value: string) => void;
}

function PaginationBar({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 0) return null;

  return (
    <div className={styles.pagination} aria-label="Pagination">
      <button
        type="button"
        className={styles.button}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Prev
      </button>
      <span>
        Page {page} of {totalPages}
      </span>
      <button
        type="button"
        className={styles.button}
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
}

export function CharactersControls({
  initialSearch,
  page,
  totalPages,
  onSearchSubmit,
  onPageChange,
}: CharactersControlsProps) {
  const [query, setQuery] = useState(initialSearch);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearchSubmit(query.trim());
  };

  return (
    <div className={styles.controls}>
      <form className={styles.searchForm} onSubmit={handleSubmit}>
        <input
          type="text"
          className={styles.input}
          placeholder="Search character by name..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search character"
        />
        <button type="submit" className={styles.button}>
          Search
        </button>
      </form>

      <PaginationBar page={page} totalPages={totalPages} onPageChange={onPageChange} />
    </div>
  );
}
