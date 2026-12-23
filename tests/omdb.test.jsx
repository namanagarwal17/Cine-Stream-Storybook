import {
  clearDetailsCache,
  DEFAULT_DISCOVERY_QUERY,
  deduplicateMovies,
  getCuratedMovies,
  getMovieDetails,
  getPosterUrl,
  normalizeOmdbMovie,
  normalizeOmdbMovieDetails,
  searchMovies,
} from '../src/services/omdb';

describe('OMDb API Service (Mocked Fetch)', () => {
  const originalEnv = process.env.NEXT_PUBLIC_OMDB_API_KEY;

  beforeEach(() => {
    process.env.NEXT_PUBLIC_OMDB_API_KEY = 'test-omdb-key';
    clearDetailsCache();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_OMDB_API_KEY = originalEnv;
    jest.restoreAllMocks();
  });

  it('searchMovies returns normalized movies and totalPages on success', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        Response: 'True',
        totalResults: '25',
        Search: [
          {
            imdbID: 'tt1375666',
            Title: 'Inception',
            Year: '2010',
            Poster: 'https://example.com/inception.jpg',
            Type: 'movie',
          },
          {
            imdbID: 'tt0816692',
            Title: 'Interstellar',
            Year: '2014',
            Poster: 'N/A',
            Type: 'movie',
          },
        ],
      }),
    });

    const data = await searchMovies('Inception', 1);

    expect(global.fetch).toHaveBeenCalledTimes(1);
    const calledUrl = global.fetch.mock.calls[0][0];
    expect(calledUrl).toContain('apikey=test-omdb-key');
    expect(calledUrl).toContain('s=Inception');
    expect(calledUrl).toContain('page=1');

    expect(data.totalResults).toBe(25);
    expect(data.totalPages).toBe(3);
    expect(data.results).toHaveLength(2);
    expect(data.results[0].Title).toBe('Inception');
    expect(data.results[1].Poster).toBeNull();
  });

  it('searchMovies returns empty results when OMDb responds with Movie not found', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        Response: 'False',
        Error: 'Movie not found!',
      }),
    });

    const data = await searchMovies('NonexistentMovieXYZ', 1);

    expect(data).toEqual({ results: [], totalResults: 0, totalPages: 1 });
  });

  it('searchMovies throws on API errors and HTTP failures', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        Response: 'False',
        Error: 'Invalid API key!',
      }),
    });

    await expect(searchMovies('Batman', 1)).rejects.toThrow('Invalid API key!');

    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    await expect(searchMovies('Batman', 1)).rejects.toThrow(
      'OMDb request failed (500)'
    );
  });

  it('throws when API key is missing or placeholder', async () => {
    process.env.NEXT_PUBLIC_OMDB_API_KEY = 'your_api_key_here';

    await expect(searchMovies('Batman', 1)).rejects.toThrow(
      /OMDb API key is not configured/i
    );
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('getCuratedMovies uses DEFAULT_DISCOVERY_QUERY', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        Response: 'True',
        totalResults: '10',
        Search: [
          {
            imdbID: 'tt0468569',
            Title: 'The Dark Knight',
            Year: '2008',
            Poster: 'https://example.com/dk.jpg',
          },
        ],
      }),
    });

    const data = await getCuratedMovies(1);
    expect(global.fetch.mock.calls[0][0]).toContain(
      `s=${DEFAULT_DISCOVERY_QUERY}`
    );
    expect(data.results).toHaveLength(1);
  });

  it('getMovieDetails fetches details, caches result, and handles NOT_FOUND', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        Response: 'True',
        imdbID: 'tt1375666',
        Title: 'Inception',
        Year: '2010',
        Poster: 'https://example.com/inception.jpg',
        imdbRating: '8.8',
        Genre: 'Action, Sci-Fi',
        Director: 'Christopher Nolan',
        Actors: 'Leonardo DiCaprio',
        Plot: 'A thief who steals corporate secrets...',
        Runtime: '148 min',
        Rated: 'PG-13',
        Released: '16 Jul 2010',
        imdbVotes: '2,000,000',
      }),
    });

    const first = await getMovieDetails('tt1375666');
    const second = await getMovieDetails('tt1375666');

    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(first.imdbRating).toBe('8.8');
    expect(second).toEqual(first);

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        Response: 'False',
        Error: 'Incorrect IMDb ID.',
      }),
    });

    await expect(getMovieDetails('tt0000000')).rejects.toMatchObject({
      message: 'Incorrect IMDb ID.',
      code: 'NOT_FOUND',
    });
  });

  it('helper functions normalize, deduplicate, and resolve poster URLs', () => {
    expect(normalizeOmdbMovie(null)).toBeNull();
    expect(normalizeOmdbMovieDetails(null)).toBeNull();
    expect(getPosterUrl('N/A')).toBeNull();
    expect(getPosterUrl('https://example.com/p.jpg')).toBe(
      'https://example.com/p.jpg'
    );
    expect(
      deduplicateMovies([
        { imdbID: 'tt1', Title: 'A' },
        { imdbID: 'tt1', Title: 'A2' },
        { imdbID: 'tt2', Title: 'B' },
      ])
    ).toHaveLength(2);
  });
});
