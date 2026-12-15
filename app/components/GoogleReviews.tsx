import {
  CONTACT_PAGE_REVIEWS,
  GOOGLE_MAPS_REVIEWS_URL,
  type SiteReview,
} from '../../lib/reviews';
import { t } from '../t8/cx';
import { Stars } from '../t8/ui';

type Props = {
  reviews?: readonly SiteReview[];
  heading?: string;
};

export default function GoogleReviews({
  reviews = CONTACT_PAGE_REVIEWS,
  heading = 'מה אומרים עלינו בגוגל',
}: Props) {
  return (
    <section className={t('gr8')}>
      <div className={t('grh8')}>
        <div>
          <h2>{heading}</h2>
          <p>ביקורות של לקוחות מפרופיל העסק בגוגל</p>
        </div>
        <a href={GOOGLE_MAPS_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className={t('more')}>
          לכל הביקורות בגוגל
        </a>
      </div>
      <div className={t('rv6 g8 g8-3')}>
        {reviews.map((review) => (
          <blockquote key={review.name} className={t('c6')}>
            <Stars label="5 כוכבים" />
            <p>&ldquo;{review.text}&rdquo;</p>
            <footer className={t('who')}>
              <i aria-hidden="true">{review.name.trim().charAt(0)}</i>
              {review.name}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
