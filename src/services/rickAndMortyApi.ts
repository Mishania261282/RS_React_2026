import type { Character, CharactersResponse } from '../types/character';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export async function fetchCharacters(
  page: number,
  search: string,
  signal?: AbortSignal,
): Promise<CharactersResponse> {
  const params = new URLSearchParams({ page: String(page) });
  const trimmedSearch = search.trim();

  if (trimmedSearch) {
    params.set('name', trimmedSearch);
  }

  const response = await fetch(`${BASE_URL}?${params.toString()}`, { signal });

  if (response.status === 404) {
    return {
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    };
  }

  if (!response.ok) {
    throw new Error('Failed to load characters list');
  }

  return (await response.json()) as CharactersResponse;
}

export async function fetchCharacterById(id: string, signal?: AbortSignal): Promise<Character> {
  const response = await fetch(`${BASE_URL}/${id}`, { signal });

  if (response.status === 404) {
    throw new Error(`Character with ID "${id}" not found`);
  }

  if (!response.ok) {
    throw new Error('Failed to load character details');
  }

  return (await response.json()) as Character;
}
