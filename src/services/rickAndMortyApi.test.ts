import { fetchCharacterById, fetchCharacters } from './rickAndMortyApi';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('fetchCharacters', () => {
  it('fetches paginated characters with search query', async () => {
    const mockData = {
      info: { count: 1, pages: 1, next: null, prev: null },
      results: [{ id: 1, name: 'Rick Sanchez' }],
    };
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve(mockData),
    } as Response);

    const result = await fetchCharacters(2, 'Rick');
    const expectedUrl = 'https://rickandmortyapi.com/api/character?page=2&name=Rick';
    expect(fetchSpy).toHaveBeenCalledWith(expectedUrl, { signal: undefined });
    expect(result.results[0].name).toBe('Rick Sanchez');
  });

  it('returns empty list when API responds with 404 on search', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 404,
    } as Response);

    const result = await fetchCharacters(1, 'UnknownName');
    expect(result.results).toEqual([]);
    expect(result.info.pages).toBe(0);
  });
});

describe('fetchCharacterById', () => {
  it('fetches single character by id and throws on 404', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ id: 5, name: 'Jerry Smith' }),
    } as Response);

    const character = await fetchCharacterById('5');
    expect(character.name).toBe('Jerry Smith');

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 404,
    } as Response);

    await expect(fetchCharacterById('999')).rejects.toThrow('Character with ID "999" not found');
  });
});
