import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { MovieDetailsFavoriteBtn } from '../../../components/MovieDetailsFavoriteBtn';
import { ErrorState } from '../../../components/StateViews';
import { getMovieDetails, getPosterUrl } from '../../../services/omdb';
import './MovieDetails.css';

export const dynamic = 'force-dynamic';

const fetchMovieById = cache((id) => getMovieDetails(id));

function isValidImdbId(id) {
  return typeof id === 'string' && /^tt\d+$/i.test(id);
}

export async function generateMetadata({ params }) {
  const { id } = await params;

  if (!isValidImdbId(id)) {
    return {
      title: 'Movie Not Found | Cine-Stream',
      description: 'The requested movie could not be found.',
    };
  }

  try {
    const movie = await fetchMovieById(id);
    if (!movie) {
      return { title: 'Movie Not Found | Cine-Stream' };
    }
    return {
      title: `${movie.Title} (${movie.Year}) | Cine-Stream`,
      description:
        movie.Plot ||
        `Explore ${movie.Title} (${movie.Year}) cast, ratings, and details on Cine-Stream.`,
    };
  } catch {
    return {
      title: 'Movie Details | Cine-Stream',
      description: 'Explore movie details on Cine-Stream.',
    };
  }
}

export default async function MovieDetailsPage({ params }) {
  const { id } = await params;

  if (!isValidImdbId(id)) {
    notFound();
  }

  let movie = null;
  let errorMessage = null;

  try {
    movie = await fetchMovieById(id);
  } catch (err) {
    if (err.code === 'NOT_FOUND') {
      notFound();
    }
    errorMessage = err.message || 'Unable to load movie details right now.';
  }

  if (errorMessage) {
    return (
      <div className="details-container">
        <Link href="/" className="btn-secondary details-back">
          &larr; Back to Discover
        </Link>
        <ErrorState message={errorMessage} />
      </div>
    );
  }

  if (!movie) {
    notFound();
  }

  const posterUrl = getPosterUrl(movie.Poster);
  const genres = movie.Genre
    ? movie.Genre.split(',').map((g) => g.trim()).filter(Boolean)
    : [];

  return (
    <div className="details-container">
      <Link href="/" className="btn-secondary details-back">
        &larr; Back to Discover
      </Link>

      <article className="details-card">
        <div className="details-poster-wrap">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={`${movie.Title} poster`}
              className="details-poster"
            />
          ) : (
            <div className="details-poster-fallback">
              <span className="fallback-label">No Poster Available</span>
            </div>
          )}
        </div>

        <div className="details-body">
          <h1 className="details-title">{movie.Title}</h1>

          <div className="details-meta-row">
            {movie.imdbRating && (
              <span className="details-badge details-rating">
                <span className="rating-star" aria-hidden="true">
                  &#9733;
                </span>
                <span>{movie.imdbRating} / 10</span>
              </span>
            )}
            <span className="details-badge">{movie.Year}</span>
            {movie.Runtime && (
              <span className="details-badge">{movie.Runtime}</span>
            )}
            {movie.Rated && (
              <span className="details-badge">{movie.Rated}</span>
            )}
          </div>

          {genres.length > 0 && (
            <div className="details-genres" aria-label="Genres">
              {genres.map((genre) => (
                <span key={genre} className="genre-pill">
                  {genre}
                </span>
              ))}
            </div>
          )}

          <p className="details-plot">
            {movie.Plot || 'No plot summary available for this title.'}
          </p>

          <div className="details-credits">
            <div className="credit-item">
              <span className="credit-label">Director</span>
              <span className="credit-value">
                {movie.Director || 'Not listed'}
              </span>
            </div>
            <div className="credit-item">
              <span className="credit-label">Cast</span>
              <span className="credit-value">
                {movie.Actors || 'Not listed'}
              </span>
            </div>
            {movie.Released && (
              <div className="credit-item">
                <span className="credit-label">Released</span>
                <span className="credit-value">{movie.Released}</span>
              </div>
            )}
            {movie.imdbVotes && (
              <div className="credit-item">
                <span className="credit-label">IMDb Votes</span>
                <span className="credit-value">{movie.imdbVotes}</span>
              </div>
            )}
          </div>

          <div className="details-actions">
            <MovieDetailsFavoriteBtn movie={movie} />
          </div>
        </div>
      </article>
    </div>
  );
}
