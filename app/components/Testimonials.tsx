import { GOOGLE_MAPS_REVIEWS_URL, SITE_REVIEWS } from '../../lib/reviews';
import { t } from '../t8/cx';
import { Stars } from '../t8/ui';
import { Band, BandHead } from '../t8/inner';

const reviews = SITE_REVIEWS;

export default function Testimonials() {
  return (
    <Band tone="wt">
      <BandHead
        title="ביקורות של לקוחות בגוגל"
        side={
          <a href={GOOGLE_MAPS_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className={t('more')}>
            לכל הביקורות בגוגל
          </a>
        }
      />
      <div className={t('rv6 g8 g8-3')}>
        {reviews.map((review) => (
          <blockquote key={review.name} className={t('c6 rz')}>
            <Stars label="5 כוכבים" />
            <p>&ldquo;{review.text}&rdquo;</p>
            <footer className={t('who')}>
              <i aria-hidden="true">{review.name.trim().charAt(0)}</i>
              {review.name}
            </footer>
          </blockquote>
        ))}
      </div>
    </Band>
  );
}
