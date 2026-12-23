import './MovieDetails.css';

export default function MovieDetailsLoading() {
  return (
    <div className="details-container" aria-busy="true" aria-label="Loading movie details">
      <div
        className="details-skeleton-line shimmer"
        style={{ width: '150px', height: '38px' }}
      />
      <div className="details-card">
        <div className="details-poster-wrap shimmer" />
        <div className="details-body">
          <div
            className="details-skeleton-line shimmer"
            style={{ width: '65%', height: '36px' }}
          />
          <div
            className="details-skeleton-line shimmer"
            style={{ width: '45%', height: '24px' }}
          />
          <div
            className="details-skeleton-line shimmer"
            style={{ width: '100%', height: '84px' }}
          />
          <div
            className="details-skeleton-line shimmer"
            style={{ width: '75%', height: '48px' }}
          />
        </div>
      </div>
    </div>
  );
}
