import Link from 'next/link';
import { EmptyState } from '../../../components/StateViews';

export default function MovieNotFound() {
  return (
    <EmptyState
      title="Movie not found"
      message="The IMDb ID is invalid or this movie could not be found in OMDb."
      action={
        <Link href="/" className="btn-primary">
          Back to Discover
        </Link>
      }
    />
  );
}
