'use client';

import { memo, useMemo } from 'react';
import { deduplicateMovies } from '../services/omdb';
import { MovieCard } from './MovieCard';
import './MovieGrid.css';

export const MovieGrid = memo(function MovieGrid({
  movies,
  isFavorite,
  onToggleFavorite,
}) {
  const uniqueMovies = useMemo(() => deduplicateMovies(movies), [movies]);

  return (
    <section className="movie-grid" aria-label="Movie results">
      {uniqueMovies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          isFavorite={isFavorite(movie.imdbID)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  );
});
