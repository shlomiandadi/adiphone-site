/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { PRICING_PACKAGES } from '../../../lib/pricing';
import { GOOGLE_MAPS_REVIEWS_URL, GOOGLE_RATING } from '../../../lib/reviews';
import { cld, splitName, type ShowcaseProject } from './data';

type Cta = { href: string; label: string; variant?: 'secondary' };

type Props = {
  projects: ShowcaseProject[];
  eyebrow: string;
  /** H1 split into display lines; joined they must equal the page's H1 text. */
  titleLines: [string, string, string];
  extraHeading: string;
  subtitle: string;
  readyLabel: string;
  ctas: Cta[];
};

export function Stars({ size = 20, label }: { size?: number; label?: string }) {
  return (
    <span className="sc-stars" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#FBBC04" d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" />
        </svg>
      ))}
    </span>
  );
}

/** Runs before paint: enables the motion layout only when it will actually run, so nothing jumps later. */
const BOOT = `(function(){try{var d=document.documentElement;if(!('IntersectionObserver' in window))return;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('sc-js');if(innerWidth<1100)d.classList.add('sc-bar-wait');}catch(e){}})();`;

export default function ShowcaseHero({ projects, eyebrow, titleLines, extraHeading, subtitle, readyLabel, ctas }: Props) {
  const withImages = projects.filter((p) => p.image);
  const wall = withImages.length > 0 ? Array.from({ length: 15 }, (_, i) => withImages[i % withImages.length]) : [];
  const cols = [wall.slice(0, 5), wall.slice(5, 10), wall.slice(10, 15)];
  const featured = withImages[0];
  const prices = PRICING_PACKAGES.filter((p) => p.id === 'landing' || p.id === 'brochure');

  return (
    <section className="sc-hero" id="hero" aria-labelledby="sc-hero-title">
      <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      <div className="sc-hero__stick">
        <div className="sc-hero__light" data-hero-light aria-hidden="true" />
        <div className="sc-hero__light sc-hero__light--c" aria-hidden="true" />
        <div className="sc-hero__spot" data-hero-spot aria-hidden="true" />

        {wall.length > 0 ? (
          <div className="sc-hero__wbox" aria-hidden="true">
            <div className="sc-hero__stage" data-hero-stage>
              <div className="sc-hero__wall" data-hero-wall>
                {cols.map((col, c) => (
                  <div key={c} className={`sc-hero__col sc-hero__col--${c + 1}`}>
                    {col.map((p, i) => (
                      <div key={`${p.slug}-${i}`} className="sc-frame">
                        <div className="sc-frame__bar"><i /><i /><i /></div>
                        <img
                          src={cld(p.image, 'c_fill,g_north,w_540,h_360,f_auto,q_auto') || ''}
                          alt=""
                          width={540}
                          height={360}
                          loading="lazy"
                          decoding="async"
                          fetchPriority="low"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="sc-hero__fade sc-hero__fade--side" />
            <div className="sc-hero__fade sc-hero__fade--bottom" />
          </div>
        ) : null}

        <div className="sc-hero__txt" data-hero-text>
          <p className="sc-hero__eye sc-en">{eyebrow}</p>
          <h1 id="sc-hero-title" className="sc-hero__h1">
            <span className="sc-ln"><span>{titleLines[0]}</span></span>
            <span className="sc-ln"><span>{titleLines[1]}</span></span>
            <span className="sc-ln sc-ln--s"><span>{titleLines[2]}</span></span>
          </h1>
          <h2 className="sc-hero__h2">{extraHeading}</h2>
          <p className="sc-hero__lead">{subtitle}</p>
          <ul className="sc-hero__prices" aria-label="מחירים">
            {prices.map((p) => (
              <li key={p.id}>
                {p.name} <b>{p.priceLabel}</b>
              </li>
            ))}
            <li>
              <b>{readyLabel}</b>
            </li>
          </ul>
          <div className="sc-hero__cta" data-hero-cta>
            {ctas.map((cta) => (
              <Link
                key={cta.href}
                href={cta.href}
                prefetch={false}
                className={`sc-btn ${cta.variant === 'secondary' ? 'sc-btn--ghost' : 'sc-btn--white'}`}
                data-magnetic
                data-cta={cta.variant === 'secondary' ? undefined : 'true'}
              >
                {cta.label}
                {cta.variant === 'secondary' ? null : <span className="sc-arr" aria-hidden="true">←</span>}
              </Link>
            ))}
          </div>
          <a className="sc-hero__rate" href={GOOGLE_MAPS_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
            <span className="sc-hero__rate-n">{GOOGLE_RATING.ratingValue}</span>
            <Stars label={`דירוג ${GOOGLE_RATING.ratingValue} מתוך 5`} />
            <span className="sc-hero__rate-t">
              <b>{GOOGLE_RATING.reviewCount} ביקורות</b>
              <br />
              בגוגל
            </span>
          </a>
        </div>

        {featured ? (
          <div className="sc-hero__reveal" data-hero-reveal aria-hidden="true">
            <img
              src={cld(featured.image, 'c_fill,g_north,w_1920,h_1080,f_auto,q_auto') || ''}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <div className="sc-hero__rc" data-hero-rc>
              <div>
                <p className="sc-hero__num sc-en">
                  <bdi dir="ltr">01 / {String(Math.min(withImages.length, 4)).padStart(2, '0')}</bdi>
                </p>
                <p className="sc-hero__rname">{splitName(featured.name)[0]}</p>
                {featured.description ? <p className="sc-hero__rdesc">{featured.description}</p> : null}
              </div>
              <Link href={`/portfolio/${featured.slug}`} prefetch={false} className="sc-btn sc-btn--white" tabIndex={-1}>
                לצפייה בפרויקט <span className="sc-arr">←</span>
              </Link>
            </div>
          </div>
        ) : null}

        <p className="sc-hero__hint" aria-hidden="true"><i />גללו למטה</p>
      </div>
    </section>
  );
}
