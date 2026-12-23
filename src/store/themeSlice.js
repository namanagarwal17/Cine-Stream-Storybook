import { createSlice } from '@reduxjs/toolkit';

export const THEME_STORAGE_KEY = 'cinestream_theme';

function normalizeThemeMode(mode) {
  return mode === 'light' ? 'light' : 'dark';
}

const initialState = {
  mode: 'dark',
  hydrated: false,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    hydrateTheme(state, action) {
      state.mode = normalizeThemeMode(action.payload);
      state.hydrated = true;
    },
    setTheme(state, action) {
      state.mode = normalizeThemeMode(action.payload);
    },
    toggleTheme(state) {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
    },
  },
});

export const { hydrateTheme, setTheme, toggleTheme } = themeSlice.actions;

export const selectThemeMode = (state) => state.theme.mode;
export const selectThemeHydrated = (state) => state.theme.hydrated;

export default themeSlice.reducer;
