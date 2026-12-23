import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  clearDetailsCache,
  deduplicateMovies,
  getPosterUrl,
  normalizeOmdbMovie,
  normalizeOmdbMovieDetails,
} from '../src/services/omdb.js';

describe('OMDb Service Helpers (Next.js)', () => {
  it('normalizes a raw OMDb search movie object', () => {
    const raw = {
      Title: 'Inception',
      Year: '2010',
      imdbID: 'tt1375666',
      Type: 'movie',
      Poster: 'https://m.media-amazon.com/images/M/inception.jpg',
    };

    const normalized = normalizeOmdbMovie(raw);
    assert.deepEqual(normalized, {
      imdbID: 'tt1375666',
      Title: 'Inception',
      Year: '2010',
      Poster: 'https://m.media-amazon.com/images/M/inception.jpg',
      imdbRating: null,
      Type: 'movie',
    });
  });

  it('converts "N/A" Poster and imdbRating to null', () => {
    const normalized = normalizeOmdbMovie({
      Title: 'Unknown Film',
      Year: '2022',
      imdbID: 'tt0000001',
      Poster: 'N/A',
      imdbRating: 'N/A',
    });

    assert.equal(normalized.Poster, null);
    assert.equal(normalized.imdbRating, null);
    assert.equal(getPosterUrl('N/A'), null);
    assert.equal(
      getPosterUrl('https://example.com/poster.jpg'),
      'https://example.com/poster.jpg'
    );
  });

  it('deduplicates movies by imdbID', () => {
    const list = [
      { imdbID: 'tt1', Title: 'One' },
      { imdbID: 'tt2', Title: 'Two' },
      { imdbID: 'tt1', Title: 'One Duplicate' },
      null,
    ];

    const unique = deduplicateMovies(list);
    assert.equal(unique.length, 2);
    assert.deepEqual(
      unique.map((m) => m.imdbID),
      ['tt1', 'tt2']
    );
  });

  it('clears details cache without throwing', () => {
    assert.doesNotThrow(() => clearDetailsCache());
  });

  it('normalizes full OMDb movie details and converts N/A fields to null', () => {
    const details = normalizeOmdbMovieDetails({
      imdbID: 'tt1375666',
      Title: 'Inception',
      Year: '2010',
      Poster: 'https://m.media-amazon.com/images/M/inception.jpg',
      imdbRating: '8.8',
      Type: 'movie',
      Genre: 'Action, Adventure, Sci-Fi',
      Director: 'Christopher Nolan',
      Actors: 'Leonardo DiCaprio, Joseph Gordon-Levitt',
      Plot: 'A thief who steals corporate secrets...',
      Runtime: '148 min',
      Rated: 'PG-13',
      Released: '16 Jul 2010',
      imdbVotes: 'N/A',
    });

    assert.equal(details.imdbRating, '8.8');
    assert.equal(details.Genre, 'Action, Adventure, Sci-Fi');
    assert.equal(details.Director, 'Christopher Nolan');
    assert.equal(details.Runtime, '148 min');
    assert.equal(details.imdbVotes, null);
  });
});
