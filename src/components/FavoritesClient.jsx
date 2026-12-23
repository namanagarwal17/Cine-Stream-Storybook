'use client';

import Link from 'next/link';
import { useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  clearFavorites,
  selectFavorites,
  toggleFavorite,
} from '../store/favoritesSlice';
import { MovieGrid } from './MovieGrid';
import { EmptyState } from './StateViews';

export function FavoritesClient() {
  const dispatch = useDispatch();
  const favorites = useSelector(selectFavorites);

  const favoriteIds = useMemo(
    () => new Set(favorites.map((item) => item.imdbID)),
    [favorites]
  );

  const isFavorite = useCallback(
    (imdbID) => favoriteIds.has(imdbID),
    [favoriteIds]
  );

  const handleToggleFavorite = useCallback(
    (movie) => {
      dispatch(toggleFavorite(movie));
    },
    [dispatch]
  );

  const handleClearAll = useCallback(() => {
    dispatch(clearFavorites());
  }, [dispatch]);

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <span className="page-eyebrow">Your Watchlist</span>
          <h1 className="page-title">Saved Favorites</h1>
          <p className="page-subtitle">
            {favorites.length === 0
              ? 'Save movies you want to revisit anytime.'
              : `${favorites.length} ${
                  favorites.length === 1 ? 'movie' : 'movies'
                } saved locally in your browser.`}
          </p>
        </div>

        {favorites.length > 0 && (
          <button
            type="button"
            className="btn-secondary"
            onClick={handleClearAll}
          >
            Clear All
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          title="No favorites yet"
          message="Tap the heart icon on any movie card to save it to your favorites list."
          action={
            <Link href="/" className="btn-primary">
              Discover Movies
            </Link>
          }
        />
      ) : (
        <MovieGrid
          movies={favorites}
          isFavorite={isFavorite}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
    </div>
  );
}
