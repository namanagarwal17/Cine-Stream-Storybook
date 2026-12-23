import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { FilterSidebar } from '../src/components/FilterSidebar';
import { MovieDetailsFavoriteBtn } from '../src/components/MovieDetailsFavoriteBtn';
import { Navbar } from '../src/components/Navbar';
import { selectFavoritesCount } from '../src/store/favoritesSlice';
import { selectCategory, setSearchQuery } from '../src/store/filtersSlice';
import { makeStore } from '../src/store/store';

const mockPush = jest.fn();
let mockPathname = '/favorites';

jest.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({ push: mockPush }),
}));

describe('Search Input, Global Filters & Details Favorite Integration', () => {
  beforeEach(() => {
    mockPathname = '/favorites';
    mockPush.mockClear();
  });

  it('renders search input with Redux value and navigates to home when typing on another route', async () => {
    const user = userEvent.setup();
    const store = makeStore();
    store.dispatch(setSearchQuery('Batman'));

    render(
      <Provider store={store}>
        <Navbar />
      </Provider>
    );

    const searchInput = screen.getByRole('searchbox', {
      name: 'Search movies',
    });
    expect(searchInput).toHaveValue('Batman');

    await user.type(searchInput, ' Begins');
    expect(searchInput).toHaveValue('Batman Begins');
    expect(mockPush).toHaveBeenCalledWith('/');
  });

  it('updates and resets global category filter in Redux via FilterSidebar', async () => {
    const user = userEvent.setup();
    const store = makeStore();

    render(
      <Provider store={store}>
        <FilterSidebar totalCount={10} visibleCount={10} />
      </Provider>
    );

    const actionChip = screen.getByRole('radio', { name: 'Action' });
    await user.click(actionChip);

    expect(selectCategory(store.getState())).toBe('Action');
    expect(actionChip).toHaveAttribute('aria-checked', 'true');

    const resetBtn = screen.getByRole('button', { name: 'Reset' });
    expect(resetBtn).toBeEnabled();
    await user.click(resetBtn);

    expect(selectCategory(store.getState())).toBe('All');
  });

  it('toggles favorite state from MovieDetailsFavoriteBtn using real Redux store', async () => {
    const user = userEvent.setup();
    const store = makeStore();
    const movie = {
      imdbID: 'tt0468569',
      Title: 'The Dark Knight',
      Year: '2008',
      Poster: 'https://example.com/dk.jpg',
    };

    render(
      <Provider store={store}>
        <MovieDetailsFavoriteBtn movie={movie} />
      </Provider>
    );

    const btn = screen.getByRole('button', { name: 'Add to Favorites' });
    await user.click(btn);

    expect(selectFavoritesCount(store.getState())).toBe(1);
    expect(
      screen.getByRole('button', { name: 'Saved in Favorites' })
    ).toHaveAttribute('aria-pressed', 'true');
  });
});
