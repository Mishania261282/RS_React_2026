export interface CharacterLocation {
  name: string;
}

export interface Character {
  id: number;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown';
  species: string;
  gender: string;
  image: string;
  origin: CharacterLocation;
  location: CharacterLocation;
}

export interface CharactersPageInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface CharactersResponse {
  info: CharactersPageInfo;
  results: Character[];
}
