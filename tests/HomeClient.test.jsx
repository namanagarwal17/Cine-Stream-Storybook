import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { HomeClient } from '../src/components/HomeClient';
import { MovieCard } from '../src/components/MovieCard';
import { clearDetailsCache } from '../src/services/omdb';
import { setCategory } from '../src/store/filtersSlice';
import { setSearchQuery } from '../src/store/filtersSlice';
import { makeStore } from '../src/store/store';

describe('HomeClient Async Flows & Infinite Scroll (Mocked OMDb)', () => {
  const originalEnv = process.env.NEXT_PUBLIC_OMDB_API_KEY;
  let observerCallback = null;

  beforeEach(() => {
    process.env.NEXT_PUBLIC_OMDB_API_KEY = 'test-omdb-key';
    clearDetailsCache();
    global.fetch = jest.fn();
    observerCallback = null;

    global.IntersectionObserver = class IntersectionObserver {
      constructor(cb) {
        observerCallback = cb;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_OMDB_API_KEY = originalEnv;
    jest.restoreAllMocks();
  });

  it('shows loading state while search API request is pending, then renders movies', async () => {
    let resolveFetch;
    global.fetch.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        })
    );

    const store = makeStore();
    store.dispatch(setSearchQuery('Inception'));

    render(
      <Provider store={store}>
        <HomeClient initialMovies={[]} initialTotalPages={1} />
      </Provider>
    );

    expect(screen.getByLabelText('Loading movies')).toBeInTheDocument();

    await act(async () => {
      resolveFetch({
        ok: true,
        json: async () => ({
          Response: 'True',
          totalResults: '1',
          Search: [
            {
              imdbID: 'tt1375666',
              Title: 'Inception',
              Year: '2010',
              Poster: 'https://example.com/inception.jpg',
              Type: 'movie',
            },
          ],
        }),
      });
    });

    expect(
      await screen.findByRole('heading', { name: 'Inception' })
    ).toBeInTheDocument();
    expect(screen.queryByLabelText('Loading movies')).not.toBeInTheDocument();
  });

  it('renders error state on API failure and recovers on Try Again', async () => {
    const user = userEvent.setup();

    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          Response: 'False',
          Error: 'Invalid API key!',
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          Response: 'True',
          totalResults: '1',
          Search: [
            {
              imdbID: 'tt0468569',
              Title: 'The Dark Knight',
              Year: '2008',
              Poster: 'https://example.com/dk.jpg',
              Type: 'movie',
            },
          ],
        }),
      });

    const store = makeStore();
    store.dispatch(setSearchQuery('Dark Knight'));

    render(
      <Provider store={store}>
        <HomeClient initialMovies={[]} initialTotalPages={1} />
      </Provider>
    );

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Invalid API key!');

    await user.click(screen.getByRole('button', { name: 'Try Again' }));

    expect(
      await screen.findByRole('heading', { name: 'The Dark Knight' })
    ).toBeInTheDocument();
  });

  it('renders empty state when search returns no movies and clears search', async () => {
    const user = userEvent.setup();

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        Response: 'False',
        Error: 'Movie not found!',
      }),
    });

    const store = makeStore();
    store.dispatch(setSearchQuery('UnknownTitle123'));

    render(
      <Provider store={store}>
        <HomeClient initialMovies={[]} initialTotalPages={1} />
      </Provider>
    );

    expect(await screen.findByText('No movies found')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Clear Search' }));
    expect(store.getState().filters.searchQuery).toBe('');
  });

  it('loads next page via IntersectionObserver and deduplicates results', async () => {
    const initialMovies = [
      {
        imdbID: 'tt0372784',
        Title: 'Batman Begins',
        Year: '2005',
        Poster: 'https://example.com/bb.jpg',
        Type: 'movie',
      },
    ];

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        Response: 'True',
        totalResults: '20',
        Search: [
          {
            imdbID: 'tt0372784',
            Title: 'Batman Begins',
            Year: '2005',
            Poster: 'https://example.com/bb.jpg',
            Type: 'movie',
          },
          {
            imdbID: 'tt1877830',
            Title: 'The Batman',
            Year: '2022',
            Poster: 'https://example.com/tb.jpg',
            Type: 'movie',
          },
        ],
      }),
    });

    const store = makeStore();

    render(
      <Provider store={store}>
        <HomeClient initialMovies={initialMovies} initialTotalPages={2} />
      </Provider>
    );

    expect(
      screen.getByRole('heading', { name: 'Batman Begins' })
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(typeof observerCallback).toBe('function');
    });

    await act(async () => {
      observerCallback([{ isIntersecting: true }]);
    });

    expect(
      await screen.findByRole('heading', { name: 'The Batman' })
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('heading', { name: 'Batman Begins' })
    ).toHaveLength(1);
  });

  it('shows filter empty state when active filter excludes all loaded movies', async () => {
    const user = userEvent.setup();
    const initialMovies = [
      {
        imdbID: 'tt0372784',
        Title: 'Batman Begins',
        Year: '2005',
        Poster: 'https://example.com/bb.jpg',
        Type: 'movie',
      },
    ];

    const store = makeStore();
    store.dispatch(setCategory('Animation'));

    render(
      <Provider store={store}>
        <HomeClient initialMovies={initialMovies} initialTotalPages={1} />
      </Provider>
    );

    expect(screen.getByText('No matching movies')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Reset Filters' }));
    expect(
      await screen.findByRole('heading', { name: 'Batman Begins' })
    ).toBeInTheDocument();
  });

  it('fetches IMDb rating on demand when clicking MovieCard rating badge', async () => {
    const user = userEvent.setup();

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        Response: 'True',
        imdbID: 'tt1375666',
        Title: 'Inception',
        Year: '2010',
        Poster: 'https://example.com/inception.jpg',
        imdbRating: '8.8',
      }),
    });

    render(
      <MovieCard
        movie={{
          imdbID: 'tt1375666',
          Title: 'Inception',
          Year: '2010',
          Poster: 'https://example.com/inception.jpg',
        }}
        isFavorite={false}
        onToggleFavorite={jest.fn()}
      />
    );

    const ratingBtn = screen.getByRole('button', {
      name: 'Load IMDb rating for Inception',
    });
    await user.click(ratingBtn);

    expect(await screen.findByText('8.8')).toBeInTheDocument();
  });
});
