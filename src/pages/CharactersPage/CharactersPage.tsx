import { useEffect, useState } from 'react';
import { Link, Outlet, useParams, useSearchParams } from 'react-router';
import { fetchCharacters } from '../../services/rickAndMortyApi';
import type { Character } from '../../types/character';
import { CharactersControls } from './CharactersControls';
import styles from './CharactersPage.module.css';

interface CharactersState {
  loadedKey: string;
  characters: Character[];
  totalPages: number;
  error: string | null;
}

interface CharactersGridProps {
  characters: Character[];
  currentQuery: string;
  selectedId?: string;
}

function parsePage(rawPage: string | null): number {
  const parsed = Number(rawPage);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

function useCharactersList(page: number, search: string) {
  const requestKey = `${page}:${search}`;
  const [state, setState] = useState<CharactersState>({
    loadedKey: '',
    characters: [],
    totalPages: 0,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    fetchCharacters(page, search, controller.signal)
      .then((data) =>
        setState({
          loadedKey: requestKey,
          characters: data.results,
          totalPages: data.info.pages,
          error: null,
        }),
      )
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        const message = err instanceof Error ? err.message : 'Failed to load data';
        setState({
          loadedKey: requestKey,
          characters: [],
          totalPages: 0,
          error: message,
        });
      });

    return () => controller.abort();
  }, [page, search, requestKey]);

  const isCurrent = state.loadedKey === requestKey;
  return {
    isLoading: !isCurrent,
    characters: isCurrent ? state.characters : [],
    totalPages: isCurrent ? state.totalPages : 0,
    error: isCurrent ? state.error : null,
  };
}

function useCharactersQuery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawPage = searchParams.get('page');
  const page = parsePage(rawPage);
  const search = searchParams.get('search') ?? '';

  useEffect(() => {
    if (rawPage !== String(page)) {
      const next = new URLSearchParams(searchParams);
      next.set('page', String(page));
      setSearchParams(next, { replace: true });
    }
  }, [rawPage, page, searchParams, setSearchParams]);

  const handleSearchSubmit = (nextSearch: string) => {
    const next = new URLSearchParams({ page: '1' });
    if (nextSearch) next.set('search', nextSearch);
    setSearchParams(next);
  };

  const handlePageChange = (nextPage: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
  };

  return {
    page,
    search,
    currentQuery: searchParams.toString(),
    handleSearchSubmit,
    handlePageChange,
  };
}

function CharactersGrid({ characters, currentQuery, selectedId }: CharactersGridProps) {
  return (
    <div className={styles.grid}>
      {characters.map((character) => (
        <Link
          key={character.id}
          to={`/characters/${character.id}?${currentQuery}`}
          className={`${styles.card} ${selectedId === String(character.id) ? styles.activeCard : ''}`}
        >
          <img src={character.image} alt={character.name} className={styles.cardImage} />
          <div className={styles.cardBody}>
            <h2 className={styles.cardTitle}>{character.name}</h2>
            <p className={styles.cardMeta}>
              {character.status} • {character.species}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function CharactersPage() {
  const { id: selectedId } = useParams();
  const { page, search, currentQuery, handleSearchSubmit, handlePageChange } = useCharactersQuery();
  const { isLoading, characters, totalPages, error } = useCharactersList(page, search);

  return (
    <section>
      <CharactersControls
        key={search}
        initialSearch={search}
        page={page}
        totalPages={totalPages}
        onSearchSubmit={handleSearchSubmit}
        onPageChange={handlePageChange}
      />
      <div className={`${styles.layout} ${selectedId ? styles.layoutWithDetails : ''}`}>
        <div>
          {isLoading && <p>Loading characters...</p>}
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
          {!isLoading && !error && characters.length === 0 && <p>No characters found.</p>}
          <CharactersGrid
            characters={characters}
            currentQuery={currentQuery}
            selectedId={selectedId}
          />
        </div>
        <Outlet />
      </div>
    </section>
  );
}
