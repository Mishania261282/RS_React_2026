import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { CharacterDetails } from '../../components/CharacterDetails/CharacterDetails';
import * as api from '../../services/rickAndMortyApi';
import { CharactersPage } from './CharactersPage';

const mockCharactersResponse = {
  info: { count: 40, pages: 2, next: 'next-url', prev: null },
  results: [
    {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive' as const,
      species: 'Human',
      gender: 'Male',
      image: 'https://example.com',
      origin: { name: 'Earth (C-137)' },
      location: { name: 'Citadel of Ricks' },
    },
  ],
};

function renderCharactersRoute() {
  render(
    <MemoryRouter initialEntries={['/characters?page=1']}>
      <Routes>
        <Route path="/characters" element={<CharactersPage />}>
          <Route path=":id" element={<CharacterDetails />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe('CharactersPage and CharacterDetails', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('loads characters, handles search and pagination', async () => {
    const listSpy = vi.spyOn(api, 'fetchCharacters').mockResolvedValue(mockCharactersResponse);
    renderCharactersRoute();

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/search character/iu), {
      target: { value: 'Morty' },
    });
    fireEvent.click(screen.getByRole('button', { name: /^search$/iu }));
    await waitFor(() => expect(listSpy).toHaveBeenCalledWith(1, 'Morty', expect.any(AbortSignal)));

    fireEvent.click(screen.getByRole('button', { name: /next/iu }));
    await waitFor(() => expect(listSpy).toHaveBeenCalledWith(2, 'Morty', expect.any(AbortSignal)));
  });

  it('opens and closes character details panel', async () => {
    vi.spyOn(api, 'fetchCharacters').mockResolvedValue(mockCharactersResponse);
    vi.spyOn(api, 'fetchCharacterById').mockResolvedValue(mockCharactersResponse.results[0]);
    renderCharactersRoute();

    fireEvent.click(await screen.findByRole('link', { name: /rick sanchez/iu }));
    expect(await screen.findByText(/citadel of ricks/iu)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /close/iu }));
    await waitFor(() => expect(screen.queryByText(/citadel of ricks/iu)).not.toBeInTheDocument());
  });
});
