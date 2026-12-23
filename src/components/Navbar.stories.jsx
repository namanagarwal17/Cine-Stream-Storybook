import { useEffect, useMemo } from 'react';
import { Provider, useSelector } from 'react-redux';
import { hydrateFavorites } from '../store/favoritesSlice';
import { setSearchQuery } from '../store/filtersSlice';
import { makeStore } from '../store/store';
import { selectThemeMode, setTheme } from '../store/themeSlice';
import { Navbar } from './Navbar';

function buildSampleFavorites(count) {
  const safeCount = Math.max(0, Math.min(99, Number(count) || 0));
  return Array.from({ length: safeCount }, (_, index) => ({
    imdbID: `tt00000${index + 1}`,
    Title: `Sample Movie ${index + 1}`,
    Year: String(2015 + (index % 10)),
    Poster: null,
    imdbRating: '8.0',
  }));
}

function NavbarThemeSurface() {
  const themeMode = useSelector(selectThemeMode);
  return (
    <div
      data-theme={themeMode}
      style={{
        minHeight: '140px',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        transition:
          'background-color var(--transition-theme), color var(--transition-theme)',
      }}
    >
      <Navbar />
    </div>
  );
}

function NavbarStoryWrapper({
  searchQuery = '',
  favoritesCount = 0,
  themeMode = 'toolbar',
  globalTheme = 'dark',
}) {
  const store = useMemo(() => makeStore(), []);
  const effectiveTheme = themeMode === 'toolbar' ? globalTheme : themeMode;

  useEffect(() => {
    store.dispatch(setSearchQuery(searchQuery));
  }, [store, searchQuery]);

  useEffect(() => {
    store.dispatch(hydrateFavorites(buildSampleFavorites(favoritesCount)));
  }, [store, favoritesCount]);

  useEffect(() => {
    store.dispatch(setTheme(effectiveTheme));
  }, [store, effectiveTheme]);

  return (
    <Provider store={store}>
      <NavbarThemeSurface />
    </Provider>
  );
}

const meta = {
  title: 'Components/Navbar',
  component: NavbarStoryWrapper,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: '/',
      },
    },
  },
  argTypes: {
    searchQuery: {
      control: 'text',
      description: 'Current search input value in Redux',
    },
    favoritesCount: {
      control: { type: 'number', min: 0, max: 99, step: 1 },
      description: 'Number of saved favorites shown in badge',
    },
    themeMode: {
      control: 'inline-radio',
      options: ['toolbar', 'dark', 'light'],
      description: 'Theme override or follow global Storybook toolbar',
    },
    globalTheme: {
      table: { disable: true },
    },
  },
  args: {
    searchQuery: '',
    favoritesCount: 0,
    themeMode: 'toolbar',
  },
  render: (args, context) => (
    <NavbarStoryWrapper
      {...args}
      globalTheme={context.parameters?.theme || context.globals?.theme || 'dark'}
    />
  ),
};

export default meta;

export const Default = {};

export const PopulatedSearchAndFavorites = {
  args: {
    searchQuery: 'Batman',
    favoritesCount: 4,
    themeMode: 'toolbar',
  },
};

export const FavoritesActive = {
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: '/favorites',
      },
    },
  },
  args: {
    searchQuery: '',
    favoritesCount: 3,
    themeMode: 'toolbar',
  },
};

export const LightTheme = {
  parameters: {
    theme: 'light',
  },
  args: {
    searchQuery: 'Inception',
    favoritesCount: 2,
    themeMode: 'light',
  },
};
