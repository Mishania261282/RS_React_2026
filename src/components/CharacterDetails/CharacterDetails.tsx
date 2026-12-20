import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router';
import { fetchCharacterById } from '../../services/rickAndMortyApi';
import type { Character } from '../../types/character';
import styles from './CharacterDetails.module.css';

interface DetailsState {
  loadedId: string | null;
  character: Character | null;
  error: string | null;
}

function DetailsContent({ character }: { character: Character }) {
  return (
    <>
      <img src={character.image} alt={character.name} className={styles.avatar} />
      <ul className={styles.list}>
        <li>
          <strong>Status:</strong> {character.status}
        </li>
        <li>
          <strong>Species:</strong> {character.species}
        </li>
        <li>
          <strong>Gender:</strong> {character.gender}
        </li>
        <li>
          <strong>Origin:</strong> {character.origin.name}
        </li>
        <li>
          <strong>Location:</strong> {character.location.name}
        </li>
      </ul>
    </>
  );
}

function useCharacterDetails(id: string | undefined) {
  const [state, setState] = useState<DetailsState>({
    loadedId: null,
    character: null,
    error: null,
  });

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    fetchCharacterById(id, controller.signal)
      .then((data) => setState({ loadedId: id, character: data, error: null }))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        const message = err instanceof Error ? err.message : 'Failed to load details';
        setState({ loadedId: id, character: null, error: message });
      });

    return () => controller.abort();
  }, [id]);

  return {
    isLoading: Boolean(id && state.loadedId !== id),
    character: state.loadedId === id ? state.character : null,
    error: state.loadedId === id ? state.error : null,
  };
}

export function CharacterDetails() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { character, isLoading, error } = useCharacterDetails(id);

  const handleClose = () => {
    const query = searchParams.toString();
    navigate(query ? `/characters?${query}` : '/characters?page=1');
  };

  return (
    <aside className={styles.panel} aria-label="Character details">
      <div className={styles.header}>
        <h2 className={styles.title}>{character?.name ?? 'Details'}</h2>
        <button type="button" className={styles.closeButton} onClick={handleClose}>
          Close
        </button>
      </div>
      {isLoading && <p>Loading details...</p>}
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      {!isLoading && !error && character && <DetailsContent character={character} />}
    </aside>
  );
}
