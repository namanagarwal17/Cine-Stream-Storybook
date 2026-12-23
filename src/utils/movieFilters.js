export const MOVIE_CATEGORIES = [
  'All',
  'Action',
  'Sci-Fi',
  'Drama',
  'Comedy',
  'Thriller',
  'Animation',
];

export const DEFAULT_PRICE_RANGE = {
  minPrice: 0,
  maxPrice: 20,
};

const ASSIGNABLE_CATEGORIES = MOVIE_CATEGORIES.filter((c) => c !== 'All');

const KEYWORD_CATEGORY_MAP = [
  { pattern: /lego|animated|toy|anime|cartoon|frozen|panda/i, category: 'Animation' },
  { pattern: /matrix|star|space|alien|future|dune|tron|cyber/i, category: 'Sci-Fi' },
  { pattern: /batman|avenger|war|knight|mission|fast|fury|bond|spider/i, category: 'Action' },
  { pattern: /laugh|comedy|hangover|superbad|funny|wedding/i, category: 'Comedy' },
  { pattern: /psycho|mystery|gone|silence|thriller|detective|zodiac/i, category: 'Thriller' },
];

function hashString(input) {
  let hash = 0;
  const str = String(input || '');
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/**
 * Derives a deterministic category for a movie using its Genre, Title, or imdbID.
 * @param {object} movie
 * @returns {string}
 */
export function getMovieCategory(movie) {
  if (!movie) return 'Drama';
  if (movie.category && ASSIGNABLE_CATEGORIES.includes(movie.category)) {
    return movie.category;
  }

  if (typeof movie.Genre === 'string') {
    const matchedGenre = ASSIGNABLE_CATEGORIES.find((cat) =>
      movie.Genre.toLowerCase().includes(cat.toLowerCase())
    );
    if (matchedGenre) return matchedGenre;
  }

  const title = movie.Title || '';
  for (const rule of KEYWORD_CATEGORY_MAP) {
    if (rule.pattern.test(title)) {
      return rule.category;
    }
  }

  const idx = hashString(movie.imdbID || title) % ASSIGNABLE_CATEGORIES.length;
  return ASSIGNABLE_CATEGORIES[idx];
}

/**
 * Derives a deterministic digital rental/stream price ($2.99 - $19.99) from Year and imdbID.
 * @param {object} movie
 * @returns {number}
 */
export function getMoviePrice(movie) {
  if (typeof movie?.price === 'number') return movie.price;

  const yearNum = parseInt(String(movie?.Year || ''), 10);
  const hash = hashString(movie?.imdbID || movie?.Title || 'movie');

  let baseDollar;
  if (!Number.isNaN(yearNum) && yearNum >= 2020) {
    baseDollar = 12 + (hash % 8); // $12.99 - $19.99
  } else if (!Number.isNaN(yearNum) && yearNum >= 2010) {
    baseDollar = 7 + (hash % 7); // $7.99 - $13.99
  } else {
    baseDollar = 2 + (hash % 7); // $2.99 - $8.99
  }

  return Number(`${baseDollar}.99`);
}

/**
 * Attaches deterministic `category` and `price` fields to a movie object.
 * @param {object} movie
 */
export function enrichMovieForFilters(movie) {
  if (!movie) return movie;
  return {
    ...movie,
    category: getMovieCategory(movie),
    price: getMoviePrice(movie),
  };
}

/**
 * Filters a list of movies by global Category and Price Range criteria.
 * @param {Array<object>} movies
 * @param {{ category: string, minPrice: number, maxPrice: number }} filters
 */
export function filterMovies(movies, { category, minPrice, maxPrice }) {
  if (!Array.isArray(movies)) return [];
  return movies.filter((movie) => {
    const movieCategory = getMovieCategory(movie);
    const moviePrice = getMoviePrice(movie);

    const matchesCategory =
      !category || category === 'All' || movieCategory === category;
    const matchesMin = moviePrice >= (minPrice ?? DEFAULT_PRICE_RANGE.minPrice);
    const matchesMax = moviePrice <= (maxPrice ?? DEFAULT_PRICE_RANGE.maxPrice);

    return matchesCategory && matchesMin && matchesMax;
  });
}
