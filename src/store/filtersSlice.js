import { createSlice } from '@reduxjs/toolkit';
import { DEFAULT_PRICE_RANGE } from '../utils/movieFilters.js';

const initialState = {
  searchQuery: '',
  category: 'All',
  minPrice: DEFAULT_PRICE_RANGE.minPrice,
  maxPrice: DEFAULT_PRICE_RANGE.maxPrice,
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload ?? '';
    },
    clearSearch(state) {
      state.searchQuery = '';
    },
    setCategory(state, action) {
      state.category = action.payload || 'All';
    },
    setMinPrice(state, action) {
      const nextMin = Number(action.payload);
      if (Number.isNaN(nextMin)) return;
      state.minPrice = Math.max(
        DEFAULT_PRICE_RANGE.minPrice,
        Math.min(nextMin, state.maxPrice)
      );
    },
    setMaxPrice(state, action) {
      const nextMax = Number(action.payload);
      if (Number.isNaN(nextMax)) return;
      state.maxPrice = Math.min(
        DEFAULT_PRICE_RANGE.maxPrice,
        Math.max(nextMax, state.minPrice)
      );
    },
    resetFilters(state) {
      state.category = 'All';
      state.minPrice = DEFAULT_PRICE_RANGE.minPrice;
      state.maxPrice = DEFAULT_PRICE_RANGE.maxPrice;
    },
  },
});

export const {
  setSearchQuery,
  clearSearch,
  setCategory,
  setMinPrice,
  setMaxPrice,
  resetFilters,
} = filtersSlice.actions;

export const selectSearchQuery = (state) => state.filters.searchQuery;
export const selectCategory = (state) => state.filters.category;
export const selectMinPrice = (state) => state.filters.minPrice;
export const selectMaxPrice = (state) => state.filters.maxPrice;
export const selectFilters = (state) => ({
  category: state.filters.category,
  minPrice: state.filters.minPrice,
  maxPrice: state.filters.maxPrice,
});
export const selectHasActiveFilters = (state) =>
  state.filters.category !== 'All' ||
  state.filters.minPrice !== DEFAULT_PRICE_RANGE.minPrice ||
  state.filters.maxPrice !== DEFAULT_PRICE_RANGE.maxPrice;

export default filtersSlice.reducer;
