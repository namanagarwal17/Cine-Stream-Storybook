import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from './favoritesSlice.js';
import filtersReducer from './filtersSlice.js';
import themeReducer from './themeSlice.js';

export function makeStore() {
  return configureStore({
    reducer: {
      favorites: favoritesReducer,
      filters: filtersReducer,
      theme: themeReducer,
    },
  });
}
