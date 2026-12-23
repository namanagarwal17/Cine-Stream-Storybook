'use client';

import { useDispatch, useSelector } from 'react-redux';
import { selectIsFavorite, toggleFavorite } from '../store/favoritesSlice';

export function MovieDetailsFavoriteBtn({ movie }) {
  const dispatch = useDispatch();
  const saved = useSelector(selectIsFavorite(movie.imdbID));

  return (
    <button
      type="button"
      className={saved ? 'btn-primary' : 'btn-secondary'}
      onClick={() => dispatch(toggleFavorite(movie))}
      aria-pressed={saved}
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill={saved ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
      <span>{saved ? 'Saved in Favorites' : 'Add to Favorites'}</span>
    </button>
  );
}
