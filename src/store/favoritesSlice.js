import { createSlice } from '@reduxjs/toolkit';
import { deduplicateMovies, normalizeOmdbMovie } from '../services/omdb.js';

export const FAVORITES_STORAGE_KEY = 'cinestream_favorites';

const initialState = {
  items: [],
  hydrated: false,
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    hydrateFavorites(state, action) {
      const rawList = Array.isArray(action.payload) ? action.payload : [];
      const normalized = rawList.map(normalizeOmdbMovie).filter(Boolean);
      state.items = deduplicateMovies(normalized);
      state.hydrated = true;
    },
    toggleFavorite(state, action) {
      const normalized = normalizeOmdbMovie(action.payload);
      if (!normalized) return;

      const exists = state.items.some(
        (item) => item.imdbID === normalized.imdbID
      );
      if (exists) {
        state.items = state.items.filter(
          (item) => item.imdbID !== normalized.imdbID
        );
      } else {
        state.items.unshift(normalized);
      }
    },
    clearFavorites(state) {
      state.items = [];
    },
  },
});

export const { hydrateFavorites, toggleFavorite, clearFavorites } =
  favoritesSlice.actions;

export const selectFavorites = (state) => state.favorites.items;
export const selectFavoritesCount = (state) => state.favorites.items.length;
export const selectFavoritesHydrated = (state) => state.favorites.hydrated;
export const selectIsFavorite = (imdbID) => (state) =>
  state.favorites.items.some((item) => item.imdbID === imdbID);

export default favoritesSlice.reducer;
