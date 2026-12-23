'use client';

import { memo, useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  resetFilters,
  selectCategory,
  selectHasActiveFilters,
  selectMaxPrice,
  selectMinPrice,
  setCategory,
  setMaxPrice,
  setMinPrice,
} from '../store/filtersSlice';
import {
  DEFAULT_PRICE_RANGE,
  MOVIE_CATEGORIES,
} from '../utils/movieFilters';
import './FilterSidebar.css';

export const FilterSidebar = memo(function FilterSidebar({
  totalCount,
  visibleCount,
}) {
  const dispatch = useDispatch();
  const category = useSelector(selectCategory);
  const minPrice = useSelector(selectMinPrice);
  const maxPrice = useSelector(selectMaxPrice);
  const hasActiveFilters = useSelector(selectHasActiveFilters);

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggleMobile = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const handleReset = useCallback(() => {
    dispatch(resetFilters());
  }, [dispatch]);

  return (
    <aside className="filter-sidebar" aria-label="Movie filters">
      <div className="filter-mobile-bar">
        <button
          type="button"
          className="btn-secondary filter-toggle-btn"
          onClick={handleToggleMobile}
          aria-expanded={mobileOpen}
        >
          <span>Filters</span>
          {hasActiveFilters && <span className="filter-active-dot" />}
        </button>
        <span className="filter-count-text">
          Showing {visibleCount} of {totalCount}
        </span>
      </div>

      <div className={`filter-panel ${mobileOpen ? 'is-open' : ''}`}>
        <div className="filter-panel-header">
          <h2 className="filter-heading">Global Filters</h2>
          <button
            type="button"
            className="filter-reset-btn"
            onClick={handleReset}
            disabled={!hasActiveFilters}
          >
            Reset
          </button>
        </div>

        <div className="filter-section">
          <h3 className="filter-label">Category</h3>
          <div className="category-list" role="radiogroup" aria-label="Category">
            {MOVIE_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={`category-chip ${active ? 'is-active' : ''}`}
                  onClick={() => dispatch(setCategory(cat))}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="filter-section">
          <div className="price-header">
            <h3 className="filter-label">Price Range</h3>
            <span className="price-value">
              ${minPrice} &ndash; ${maxPrice}
            </span>
          </div>

          <div className="range-group">
            <label className="range-control">
              <span className="range-caption">Min: ${minPrice}</span>
              <input
                type="range"
                min={DEFAULT_PRICE_RANGE.minPrice}
                max={DEFAULT_PRICE_RANGE.maxPrice}
                step={1}
                value={minPrice}
                aria-label="Minimum price"
                onChange={(e) => dispatch(setMinPrice(Number(e.target.value)))}
              />
            </label>

            <label className="range-control">
              <span className="range-caption">Max: ${maxPrice}</span>
              <input
                type="range"
                min={DEFAULT_PRICE_RANGE.minPrice}
                max={DEFAULT_PRICE_RANGE.maxPrice}
                step={1}
                value={maxPrice}
                aria-label="Maximum price"
                onChange={(e) => dispatch(setMaxPrice(Number(e.target.value)))}
              />
            </label>
          </div>
        </div>

        <p className="filter-summary">
          Showing <strong>{visibleCount}</strong> of{' '}
          <strong>{totalCount}</strong> loaded movies
        </p>
      </div>
    </aside>
  );
});
