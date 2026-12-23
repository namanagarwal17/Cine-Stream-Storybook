import { useEffect, useState } from 'react';
import { fn } from 'storybook/test';
import { MovieCard } from './MovieCard';

const SAMPLE_POSTERS = {
  darkKnight:
    'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg',
  inception:
    'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
  spiderVerse:
    'https://m.media-amazon.com/images/M/MV5BMjMwNDkxMTgzOF5BMl5BanBnXkFtZTgwNTkwNTQ3NjM@._V1_SX300.jpg',
  strangelove:
    'https://m.media-amazon.com/images/M/MV5BZWI3ZTMxNjctMjdlNS00NmUwLWFiM2YtZDUyY2I3N2MxYTE0XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
};

function MovieCardStoryWrapper({
  title,
  year,
  poster,
  rating,
  genre,
  imdbID,
  isFavorite,
  onToggleFavorite,
}) {
  const [favorite, setFavorite] = useState(Boolean(isFavorite));

  useEffect(() => {
    setFavorite(Boolean(isFavorite));
  }, [isFavorite]);

  const movie = {
    imdbID: imdbID || 'tt0468569',
    Title: title || 'Untitled Movie',
    Year: year || 'TBA',
    Poster: poster || null,
    imdbRating: rating || null,
    Genre: genre || 'Drama',
  };

  const handleToggle = (moviePayload) => {
    setFavorite((prev) => !prev);
    onToggleFavorite?.(moviePayload);
  };

  return (
    <div style={{ width: '240px' }}>
      <MovieCard
        movie={movie}
        isFavorite={favorite}
        onToggleFavorite={handleToggle}
      />
    </div>
  );
}

const meta = {
  title: 'Components/MovieCard',
  component: MovieCardStoryWrapper,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    title: { control: 'text', description: 'Movie title' },
    year: { control: 'text', description: 'Release year' },
    poster: { control: 'text', description: 'Poster image URL (empty for fallback)' },
    rating: { control: 'text', description: 'IMDb rating string (empty for on-demand)' },
    genre: {
      control: 'select',
      options: [
        'Action, Crime, Drama',
        'Sci-Fi, Action',
        'Animation, Adventure, Comedy',
        'Thriller, Mystery',
        'Comedy',
        'Drama',
      ],
      description: 'Genre string used for category derivation',
    },
    imdbID: { control: 'text', description: 'IMDb identifier' },
    isFavorite: { control: 'boolean', description: 'Favorite toggle state' },
    onToggleFavorite: { action: 'toggleFavorite' },
  },
  args: {
    title: 'The Dark Knight',
    year: '2008',
    poster: SAMPLE_POSTERS.darkKnight,
    rating: '9.0',
    genre: 'Action, Crime, Drama',
    imdbID: 'tt0468569',
    isFavorite: false,
    onToggleFavorite: fn(),
  },
};

export default meta;

export const Default = {};

export const Favorited = {
  args: {
    title: 'Inception',
    year: '2010',
    poster: SAMPLE_POSTERS.inception,
    rating: '8.8',
    genre: 'Sci-Fi, Action',
    imdbID: 'tt1375666',
    isFavorite: true,
  },
};

export const NoPoster = {
  args: {
    title: 'Midnight Signal',
    year: '2024',
    poster: '',
    rating: '',
    genre: 'Thriller, Mystery',
    imdbID: 'tt9999999',
    isFavorite: false,
  },
};

export const LongTitle = {
  args: {
    title:
      'Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb',
    year: '1964',
    poster: SAMPLE_POSTERS.strangelove,
    rating: '8.4',
    genre: 'Comedy',
    imdbID: 'tt0057012',
    isFavorite: false,
  },
};

export const LightTheme = {
  parameters: {
    theme: 'light',
  },
  args: {
    title: 'Spider-Man: Into the Spider-Verse',
    year: '2018',
    poster: SAMPLE_POSTERS.spiderVerse,
    rating: '8.4',
    genre: 'Animation, Adventure, Comedy',
    imdbID: 'tt4633694',
    isFavorite: true,
  },
};
