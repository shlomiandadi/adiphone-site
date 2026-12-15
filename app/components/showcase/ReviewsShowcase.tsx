import { GOOGLE_MAPS_REVIEWS_URL, GOOGLE_RATING, SITE_REVIEWS, type SiteReview } from '../../../lib/reviews';
import { Stars } from './ShowcaseHero';

function Card({ review, hidden }: { review: SiteReview; hidden?: boolean }) {
  return (
    <li className="sc-qc" aria-hidden={hidden || undefined}>
      <Stars size={16} label={hidden ? undefined : '5 כוכבים'} />
      <blockquote>
        <p>&ldquo;{review.text}&rdquo;</p>
      </blockquote>
      <p className="sc-qc__who">
        <i aria-hidden="true">{review.name.trim().charAt(0)}</i>
        {review.name}
      </p>
    </li>
  );
}

export default function ReviewsShowcase() {
  const half = Math.ceil(SITE_REVIEWS.length / 2);
  const rows = [SITE_REVIEWS.slice(0, half), SITE_REVIEWS.slice(half)];

  return (
    <section className="sc-rev" id="reviews" aria-labelledby="sc-rev-title" data-rev>
      <div className="sc-rev__disc" data-rev-disc aria-hidden="true" />
      <div className="sc-w">
        <div className="sc-rev__top" data-fold="rtop">
          <h2 id="sc-rev-title" className="sc-rev__h2">
            <span className="sc-five">{GOOGLE_RATING.ratingValue}</span>{' '}
            <span className="sc-rev__star">★</span>{' '}
            <span className="sc-rev__sub">
              מ-<span className="tabular-nums">{GOOGLE_RATING.reviewCount}</span> ביקורות בגוגל
            </span>
          </h2>
          <div className="sc-rev__side">
            <Stars size={34} />
            <p className="sc-kicker sc-kicker--blue"><i aria-hidden="true" />ביקורות אמיתיות מגוגל</p>
            <a
              href={GOOGLE_MAPS_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sc-more sc-more--blue"
            >
              לכל הביקורות בגוגל
            </a>
          </div>
        </div>
      </div>
      <div className="sc-rows" data-rev-rows>
        {rows.map((row, r) => (
          <ul key={r} className={`sc-row sc-row--${r + 1}`} data-rev-row={r}>
            {row.map((review) => (
              <Card key={review.name} review={review} />
            ))}
            {row.map((review) => (
              <Card key={`${review.name}-dup`} review={review} hidden />
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
