import { HomeClient } from '../components/HomeClient';
import { getCuratedMovies } from '../services/omdb';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let initialMovies = [];
  let initialTotalPages = 1;
  let initialError = null;

  try {
    const data = await getCuratedMovies(1);
    initialMovies = data.results;
    initialTotalPages = data.totalPages;
  } catch (err) {
    initialError = err.message || 'Unable to load movies right now.';
  }

  return (
    <HomeClient
      initialMovies={initialMovies}
      initialTotalPages={initialTotalPages}
      initialError={initialError}
    />
  );
}
