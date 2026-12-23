'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { selectFavoritesCount } from '../store/favoritesSlice';
import {
  clearSearch,
  selectSearchQuery,
  setSearchQuery,
} from '../store/filtersSlice';
import { selectThemeMode, toggleTheme } from '../store/themeSlice';
import './Navbar.css';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();

  const searchQuery = useSelector(selectSearchQuery);
  const favoritesCount = useSelector(selectFavoritesCount);
  const themeMode = useSelector(selectThemeMode);
  const isLight = themeMode === 'light';

  const handleInputChange = (e) => {
    const nextValue = e.target.value;
    dispatch(setSearchQuery(nextValue));
    if (pathname !== '/' && nextValue.trim() !== '') {
      router.push('/');
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link
          href="/"
          className="brand"
          onClick={() => dispatch(clearSearch())}
        >
          <span className="brand-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm5 4.5v7l6-3.5-6-3.5z" />
            </svg>
          </span>
          <span className="brand-text">
            CINE<span className="brand-accent">-STREAM</span>
          </span>
        </Link>

        <div className="search-wrapper" role="search">
          <span className="search-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            type="search"
            className="search-input"
            placeholder="Search movies by title..."
            aria-label="Search movies"
            value={searchQuery}
            onChange={handleInputChange}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => dispatch(clearSearch())}
              aria-label="Clear search"
            >
              &times;
            </button>
          )}
        </div>

        <nav className="nav-links" aria-label="Primary navigation">
          <Link
            href="/"
            className={`nav-link ${pathname === '/' ? 'nav-link-active' : ''}`}
          >
            Discover
          </Link>
          <Link
            href="/favorites"
            className={`nav-link ${
              pathname === '/favorites' ? 'nav-link-active' : ''
            }`}
          >
            <span>Favorites</span>
            <span className="nav-badge" aria-label={`${favoritesCount} saved`}>
              {favoritesCount}
            </span>
          </Link>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={() => dispatch(toggleTheme())}
            aria-label={
              isLight ? 'Switch to dark mode' : 'Switch to light mode'
            }
            title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {isLight ? (
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
