import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { Navbar } from '../src/components/Navbar';
import { hydrateFavorites } from '../src/store/favoritesSlice';
import { selectSearchQuery } from '../src/store/filtersSlice';
import { makeStore } from '../src/store/store';
import { selectThemeMode } from '../src/store/themeSlice';

const mockPush = jest.fn();
let mockPathname = '/';

jest.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({ push: mockPush }),
}));

describe('Navbar Component', () => {
  beforeEach(() => {
    mockPathname = '/';
    mockPush.mockClear();
  });

  it('renders navigation links, favorites count badge, search input, and theme toggle', () => {
    const store = makeStore();
    store.dispatch(
      hydrateFavorites([
        { imdbID: 'tt1375666', Title: 'Inception', Year: '2010' },
      ])
    );

    render(
      <Provider store={store}>
        <Navbar />
      </Provider>
    );

    expect(screen.getByRole('link', { name: 'Discover' })).toHaveAttribute(
      'href',
      '/'
    );
    expect(screen.getByRole('link', { name: /favorites/i })).toHaveAttribute(
      'href',
      '/favorites'
    );
    expect(screen.getByLabelText('1 saved')).toHaveTextContent('1');
    expect(
      screen.getByRole('searchbox', { name: 'Search movies' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Switch to light mode' })
    ).toBeInTheDocument();
  });

  it('updates Redux search query when user types and clears on clear button click', async () => {
    const user = userEvent.setup();
    const store = makeStore();

    render(
      <Provider store={store}>
        <Navbar />
      </Provider>
    );

    const searchInput = screen.getByRole('searchbox', {
      name: 'Search movies',
    });

    await user.type(searchInput, 'Interstellar');

    expect(searchInput).toHaveValue('Interstellar');
    expect(selectSearchQuery(store.getState())).toBe('Interstellar');

    const clearBtn = screen.getByRole('button', { name: 'Clear search' });
    await user.click(clearBtn);

    expect(searchInput).toHaveValue('');
    expect(selectSearchQuery(store.getState())).toBe('');
  });

  it('toggles Redux theme state between dark and light when theme button is clicked', async () => {
    const user = userEvent.setup();
    const store = makeStore();

    render(
      <Provider store={store}>
        <Navbar />
      </Provider>
    );

    expect(selectThemeMode(store.getState())).toBe('dark');

    const toLightBtn = screen.getByRole('button', {
      name: 'Switch to light mode',
    });
    await user.click(toLightBtn);

    expect(selectThemeMode(store.getState())).toBe('light');

    const toDarkBtn = screen.getByRole('button', {
      name: 'Switch to dark mode',
    });
    await user.click(toDarkBtn);

    expect(selectThemeMode(store.getState())).toBe('dark');
  });
});
