'use client';

import { useEffect, useRef } from 'react';
import { Provider } from 'react-redux';
import {
  FAVORITES_STORAGE_KEY,
  hydrateFavorites,
} from './favoritesSlice';
import { makeStore } from './store';
import { hydrateTheme, THEME_STORAGE_KEY } from './themeSlice';

function readStoredFavorites() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStoredTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function applyThemeToDocument(mode) {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', mode);
}

export function StoreProvider({ children }) {
  const storeRef = useRef(null);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  useEffect(() => {
    const store = storeRef.current;

    const initialTheme = readStoredTheme();
    store.dispatch(hydrateTheme(initialTheme));
    applyThemeToDocument(initialTheme);

    store.dispatch(hydrateFavorites(readStoredFavorites()));

    let prevItems = store.getState().favorites.items;
    let prevTheme = store.getState().theme.mode;

    const unsubscribe = store.subscribe(() => {
      const state = store.getState();

      const { items, hydrated: favHydrated } = state.favorites;
      if (favHydrated && items !== prevItems) {
        prevItems = items;
        try {
          window.localStorage.setItem(
            FAVORITES_STORAGE_KEY,
            JSON.stringify(items)
          );
        } catch {
          // Ignore storage quota or private-browsing write errors
        }
      }

      const { mode, hydrated: themeHydrated } = state.theme;
      if (themeHydrated && mode !== prevTheme) {
        prevTheme = mode;
        applyThemeToDocument(mode);
        try {
          window.localStorage.setItem(THEME_STORAGE_KEY, mode);
        } catch {
          // Ignore storage quota or private-browsing write errors
        }
      }
    });

    const handleStorage = (event) => {
      if (event.key === FAVORITES_STORAGE_KEY) {
        store.dispatch(hydrateFavorites(readStoredFavorites()));
      } else if (event.key === THEME_STORAGE_KEY) {
        const nextTheme = readStoredTheme();
        store.dispatch(hydrateTheme(nextTheme));
        applyThemeToDocument(nextTheme);
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => {
      unsubscribe();
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}
