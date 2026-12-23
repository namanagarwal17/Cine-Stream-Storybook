import { useEffect, useMemo } from 'react';
import { Provider } from 'react-redux';
import {
  resetFilters,
  setCategory,
  setMaxPrice,
  setMinPrice,
} from '../store/filtersSlice';
import { makeStore } from '../store/store';
import { DEFAULT_PRICE_RANGE, MOVIE_CATEGORIES } from '../utils/movieFilters';
import { FilterSidebar } from './FilterSidebar';

function FilterSidebarStoryWrapper({
  category = 'All',
  minPrice = DEFAULT_PRICE_RANGE.minPrice,
  maxPrice = DEFAULT_PRICE_RANGE.maxPrice,
  totalCount = 24,
  visibleCount = 24,
}) {
  const store = useMemo(() => makeStore(), []);

  useEffect(() => {
    store.dispatch(resetFilters());
    store.dispatch(setCategory(category));
    store.dispatch(setMaxPrice(maxPrice));
    store.dispatch(setMinPrice(minPrice));
  }, [store, category, minPrice, maxPrice]);

  return (
    <Provider store={store}>
      <div style={{ width: '280px', maxWidth: '100%' }}>
        <FilterSidebar totalCount={totalCount} visibleCount={visibleCount} />
      </div>
    </Provider>
  );
}

const meta = {
  title: 'Components/FilterSidebar',
  component: FilterSidebarStoryWrapper,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    category: {
      control: 'select',
      options: MOVIE_CATEGORIES,
      description: 'Selected movie category',
    },
    minPrice: {
      control: {
        type: 'range',
        min: DEFAULT_PRICE_RANGE.minPrice,
        max: DEFAULT_PRICE_RANGE.maxPrice,
        step: 1,
      },
      description: 'Minimum rental/stream price ($)',
    },
    maxPrice: {
      control: {
        type: 'range',
        min: DEFAULT_PRICE_RANGE.minPrice,
        max: DEFAULT_PRICE_RANGE.maxPrice,
        step: 1,
      },
      description: 'Maximum rental/stream price ($)',
    },
    totalCount: {
      control: { type: 'number', min: 0, max: 200, step: 1 },
      description: 'Total loaded movies',
    },
    visibleCount: {
      control: { type: 'number', min: 0, max: 200, step: 1 },
      description: 'Movies matching active filters',
    },
  },
  args: {
    category: 'All',
    minPrice: DEFAULT_PRICE_RANGE.minPrice,
    maxPrice: DEFAULT_PRICE_RANGE.maxPrice,
    totalCount: 24,
    visibleCount: 24,
  },
};

export default meta;

export const Default = {};

export const ActiveFilters = {
  args: {
    category: 'Sci-Fi',
    minPrice: 8,
    maxPrice: 16,
    totalCount: 24,
    visibleCount: 6,
  },
};

export const EmptyResults = {
  args: {
    category: 'Thriller',
    minPrice: 18,
    maxPrice: 20,
    totalCount: 24,
    visibleCount: 0,
  },
};

export const LightTheme = {
  parameters: {
    theme: 'light',
  },
  args: {
    category: 'Action',
    minPrice: 5,
    maxPrice: 15,
    totalCount: 24,
    visibleCount: 9,
  },
};
