import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FavoritesClient } from '../src/components/FavoritesClient';
import { FAVORITES_STORAGE_KEY } from '../src/store/favoritesSlice';
import { StoreProvider } from '../src/store/StoreProvider';
import { THEME_STORAGE_KEY } from '../src/store/themeSlice';

describe('FavoritesClient & StoreProvider LocalStorage Persistence', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('renders empty state when no favorites are stored', () => {
    render(
      <StoreProvider>
        <FavoritesClient />
      </StoreProvider>
    );

    expect(screen.getByText('No favorites yet')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Discover Movies' })
    ).toHaveAttribute('href', '/');
  });

  it('hydrates stored favorites and theme from LocalStorage and clears all on click', async () => {
    const user = userEvent.setup();

    window.localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify([
        {
          imdbID: 'tt1375666',
          Title: 'Inception',
          Year: '2010',
          Poster: 'https://example.com/inception.jpg',
          imdbRating: '8.8',
        },
      ])
    );
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light');

    render(
      <StoreProvider>
        <FavoritesClient />
      </StoreProvider>
    );

    expect(
      await screen.findByRole('heading', { name: 'Inception' })
    ).toBeInTheDocument();
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    await user.click(screen.getByRole('button', { name: 'Clear All' }));

    expect(await screen.findByText('No favorites yet')).toBeInTheDocument();
    expect(window.localStorage.getItem(FAVORITES_STORAGE_KEY)).toBe('[]');
  });
});
