import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { MovieCard } from '../src/components/MovieCard';
import {
  selectFavoritesCount,
  selectIsFavorite,
  toggleFavorite,
} from '../src/store/favoritesSlice';
import { makeStore } from '../src/store/store';

const sampleMovie = {
  imdbID: 'tt1375666',
  Title: 'Inception',
  Year: '2010',
  Poster: 'https://m.media-amazon.com/images/M/inception.jpg',
  imdbRating: '8.8',
  Type: 'movie',
};

function ConnectedMovieCard({ movie }) {
  const dispatch = useDispatch();
  const isFav = useSelector(selectIsFavorite(movie.imdbID));

  return (
    <MovieCard
      movie={movie}
      isFavorite={isFav}
      onToggleFavorite={(item) => dispatch(toggleFavorite(item))}
    />
  );
}

describe('MovieCard Component', () => {
  it('renders movie title, poster, rating, year, and details link', () => {
    render(
      <MovieCard
        movie={sampleMovie}
        isFavorite={false}
        onToggleFavorite={jest.fn()}
      />
    );

    expect(
      screen.getByRole('heading', { name: 'Inception' })
    ).toBeInTheDocument();

    const poster = screen.getByRole('img', { name: 'Inception poster' });
    expect(poster).toHaveAttribute('src', sampleMovie.Poster);
    expect(poster).toHaveAttribute('loading', 'lazy');

    expect(screen.getByText('2010')).toBeInTheDocument();
    expect(screen.getByText('8.8')).toBeInTheDocument();

    const detailsLink = screen.getByRole('link', {
      name: 'View details for Inception',
    });
    expect(detailsLink).toHaveAttribute('href', '/movie/tt1375666');
  });

  it('renders missing-poster fallback when Poster is unavailable', () => {
    const noPosterMovie = { ...sampleMovie, Poster: null };
    render(
      <MovieCard
        movie={noPosterMovie}
        isFavorite={false}
        onToggleFavorite={jest.fn()}
      />
    );

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Poster unavailable')).toBeInTheDocument();
    expect(screen.getByText('No Poster')).toBeInTheDocument();
  });

  it('toggles favorite state in Redux store when favorite button is clicked', async () => {
    const user = userEvent.setup();
    const store = makeStore();

    render(
      <Provider store={store}>
        <ConnectedMovieCard movie={sampleMovie} />
      </Provider>
    );

    const addBtn = screen.getByRole('button', {
      name: 'Add Inception to favorites',
    });
    expect(addBtn).toHaveAttribute('aria-pressed', 'false');
    expect(selectFavoritesCount(store.getState())).toBe(0);

    await user.click(addBtn);

    expect(selectFavoritesCount(store.getState())).toBe(1);
    const removeBtn = screen.getByRole('button', {
      name: 'Remove Inception from favorites',
    });
    expect(removeBtn).toHaveAttribute('aria-pressed', 'true');

    await user.click(removeBtn);

    expect(selectFavoritesCount(store.getState())).toBe(0);
    expect(
      screen.getByRole('button', { name: 'Add Inception to favorites' })
    ).toHaveAttribute('aria-pressed', 'false');
  });
});
