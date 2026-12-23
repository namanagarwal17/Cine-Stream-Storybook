import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  clearFavorites,
  hydrateFavorites,
  selectFavorites,
  selectFavoritesCount,
  selectFavoritesHydrated,
  selectIsFavorite,
  toggleFavorite,
} from '../src/store/favoritesSlice.js';
import {
  resetFilters,
  selectCategory,
  selectHasActiveFilters,
  selectMaxPrice,
  selectMinPrice,
  selectSearchQuery,
  setCategory,
  setMaxPrice,
  setMinPrice,
  setSearchQuery,
} from '../src/store/filtersSlice.js';
import { makeStore } from '../src/store/store.js';
import {
  THEME_STORAGE_KEY,
  hydrateTheme,
  selectThemeHydrated,
  selectThemeMode,
  setTheme,
  toggleTheme,
} from '../src/store/themeSlice.js';
import {
  filterMovies,
  getMovieCategory,
  getMoviePrice,
} from '../src/utils/movieFilters.js';

describe('Redux Favorites Slice', () => {
  it('hydrates stored favorites without duplicates and marks hydrated', () => {
    const store = makeStore();
    assert.equal(selectFavoritesHydrated(store.getState()), false);

    store.dispatch(
      hydrateFavorites([
        { imdbID: 'tt1375666', Title: 'Inception', Year: '2010', Poster: 'N/A' },
        { imdbID: 'tt1375666', Title: 'Inception Duplicate', Year: '2010' },
        { imdbID: 'tt0468569', Title: 'The Dark Knight', Year: '2008' },
      ])
    );

    const state = store.getState();
    assert.equal(selectFavoritesHydrated(state), true);
    assert.equal(selectFavoritesCount(state), 2);
    assert.equal(selectIsFavorite('tt1375666')(state), true);
    assert.equal(selectIsFavorite('tt9999999')(state), false);
  });

  it('toggles favorites on/off and clears all favorites', () => {
    const store = makeStore();
    const movie = {
      imdbID: 'tt0816692',
      Title: 'Interstellar',
      Year: '2014',
      Poster: 'https://example.com/interstellar.jpg',
    };

    store.dispatch(toggleFavorite(movie));
    assert.equal(selectFavoritesCount(store.getState()), 1);
    assert.equal(selectFavorites(store.getState())[0].imdbID, 'tt0816692');

    store.dispatch(toggleFavorite(movie));
    assert.equal(selectFavoritesCount(store.getState()), 0);

    store.dispatch(toggleFavorite(movie));
    store.dispatch(clearFavorites());
    assert.equal(selectFavoritesCount(store.getState()), 0);
  });
});

describe('Redux Global Filters Slice & Movie Filtering', () => {
  it('updates search, category, price range, and resets filters', () => {
    const store = makeStore();
    assert.equal(selectHasActiveFilters(store.getState()), false);

    store.dispatch(setSearchQuery('Batman'));
    assert.equal(selectSearchQuery(store.getState()), 'Batman');

    store.dispatch(setCategory('Action'));
    store.dispatch(setMinPrice(5));
    store.dispatch(setMaxPrice(15));

    const activeState = store.getState();
    assert.equal(selectCategory(activeState), 'Action');
    assert.equal(selectMinPrice(activeState), 5);
    assert.equal(selectMaxPrice(activeState), 15);
    assert.equal(selectHasActiveFilters(activeState), true);

    store.dispatch(resetFilters());
    const resetState = store.getState();
    assert.equal(selectCategory(resetState), 'All');
    assert.equal(selectMinPrice(resetState), 0);
    assert.equal(selectMaxPrice(resetState), 20);
    assert.equal(selectHasActiveFilters(resetState), false);
  });

  it('clamps minPrice <= maxPrice and maxPrice >= minPrice', () => {
    const store = makeStore();
    store.dispatch(setMaxPrice(10));
    store.dispatch(setMinPrice(15));
    assert.equal(selectMinPrice(store.getState()), 10);

    store.dispatch(setMaxPrice(5));
    assert.equal(selectMaxPrice(store.getState()), 10);
  });

  it('filters movies by category and price range', () => {
    const movies = [
      { imdbID: 'tt0468569', Title: 'The Dark Knight', Year: '2008' },
      { imdbID: 'tt0133093', Title: 'The Matrix', Year: '1999' },
      { imdbID: 'tt0114709', Title: 'Toy Story', Year: '1995' },
    ];

    assert.equal(getMovieCategory(movies[0]), 'Action');
    assert.equal(getMovieCategory(movies[1]), 'Sci-Fi');
    assert.equal(getMovieCategory(movies[2]), 'Animation');

    const actionOnly = filterMovies(movies, {
      category: 'Action',
      minPrice: 0,
      maxPrice: 20,
    });
    assert.equal(actionOnly.length, 1);
    assert.equal(actionOnly[0].imdbID, 'tt0468569');

    const price = getMoviePrice(movies[0]);
    const inPriceRange = filterMovies(movies, {
      category: 'All',
      minPrice: Math.floor(price),
      maxPrice: Math.ceil(price),
    });
    assert.ok(inPriceRange.some((m) => m.imdbID === 'tt0468569'));
  });
});

describe('Redux Global Theme Slice', () => {
  it('hydrates, toggles, sets theme, and exposes favorites/filters/theme in store', () => {
    const store = makeStore();
    const initialState = store.getState();

    assert.ok('favorites' in initialState);
    assert.ok('filters' in initialState);
    assert.ok('theme' in initialState);
    assert.equal(THEME_STORAGE_KEY, 'cinestream_theme');
    assert.equal(selectThemeMode(initialState), 'dark');
    assert.equal(selectThemeHydrated(initialState), false);

    store.dispatch(hydrateTheme('light'));
    assert.equal(selectThemeMode(store.getState()), 'light');
    assert.equal(selectThemeHydrated(store.getState()), true);

    store.dispatch(toggleTheme());
    assert.equal(selectThemeMode(store.getState()), 'dark');

    store.dispatch(setTheme('light'));
    assert.equal(selectThemeMode(store.getState()), 'light');

    store.dispatch(hydrateTheme('invalid-value'));
    assert.equal(selectThemeMode(store.getState()), 'dark');
  });
});
