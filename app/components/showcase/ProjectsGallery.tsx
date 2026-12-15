/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { FEATURED_HOME_PORTFOLIO } from '../../../lib/related-content';
import { cld, splitName, type ShowcaseProject } from './data';

const FEATURED_COUNT = 4;
const INDEX_COUNT = 6;

export default function ProjectsGallery({ projects }: { projects: ShowcaseProject[] }) {
  const featured = projects.slice(0, FEATURED_COUNT);
  const more = projects.slice(FEATURED_COUNT, FEATURED_COUNT + INDEX_COUNT);
  const total = featured.length + (more.length > 0 ? 1 : 0);

  return (
    <section className="sc-cases" id="cases" aria-labelledby="sc-cases-title" data-cases>
      <div className="sc-cases__pin">
        <div className="sc-w sc-chd">
          <div>
            <p className="sc-kicker"><i aria-hidden="true" />תיק עבודות</p>
            <h2 id="sc-cases-title" className="sc-h2" data-split>הפרויקטים שלנו</h2>
          </div>
          <Link href="/portfolio" prefetch={false} className="sc-more" data-magnetic>
            לכל הפרויקטים <span className="sc-arr" aria-hidden="true">←</span>
          </Link>
        </div>

        {projects.length === 0 ? (
          <p className="sc-w sc-cases__empty">לא נמצאו פרויקטים.</p>
        ) : (
          <ol className="sc-track" data-track>
            {featured.map((p, i) => {
              const [title, sub] = splitName(p.name);
              const img = cld(p.image, 'c_fill,g_north,w_1200,h_800,f_auto,q_auto');
              return (
                <li key={p.id || p.slug} className="sc-case">
                  <div className="sc-case__ct">
                    <span className="sc-case__n sc-en" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="sc-case__h3">
                      {title}
                      {sub ? <span className="sc-case__sub"><span className="sr-only"> – </span>{sub}</span> : null}
                    </h3>
                    {p.description ? <p className="sc-case__p">{p.description}</p> : null}
                    {p.technologies && p.technologies.length > 0 ? (
                      <ul className="sc-chips" aria-label="טכנולוגיות">
                        {p.technologies.slice(0, 3).map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    ) : null}
                    <Link href={`/portfolio/${p.slug}`} prefetch={false} className="sc-btn sc-btn--white" data-magnetic>
                      לצפייה בפרויקט <span className="sc-arr" aria-hidden="true">←</span>
                    </Link>
                  </div>
                  <Link
                    href={`/portfolio/${p.slug}`}
                    prefetch={false}
                    className="sc-media"
                    data-media
                    data-tilt
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <span className="sc-frame sc-frame--lg">
                      <span className="sc-frame__bar"><i /><i /><i /></span>
                      <span className="sc-scr">
                        {img ? (
                          <img src={img} alt="" width={1200} height={800} loading="lazy" decoding="async" />
                        ) : (
                          <span className="sc-scr__name">{title}</span>
                        )}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
            {more.length > 0 ? (
              <li className="sc-case sc-case--idx">
                <div className="sc-case__ct">
                  <span className="sc-case__n sc-en" aria-hidden="true">+</span>
                  <h3 className="sc-case__h3">עוד מהתיק</h3>
                  <p className="sc-case__p">אתרים ומערכות ללקוחות מתחומים שונים.</p>
                  <Link href="/portfolio" prefetch={false} className="sc-btn sc-btn--white" data-magnetic>
                    לכל הפרויקטים <span className="sc-arr" aria-hidden="true">←</span>
                  </Link>
                </div>
                <ul className="sc-idx">
                  {more.map((p) => {
                    const [title, sub] = splitName(p.name);
                    return (
                      <li key={p.id || p.slug}>
                        <Link href={`/portfolio/${p.slug}`} prefetch={false}>
                          <b>{title}</b>
                          <span>{sub || p.description}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ) : null}
          </ol>
        )}

        <div className="sc-w sc-cases__foot">
          <p className="sc-cases__links">
            {FEATURED_HOME_PORTFOLIO.map((item, index) => (
              <span key={item.href}>
                {index > 0 ? ' · ' : null}
                <Link href={item.href} prefetch={false}>{item.label}</Link>
              </span>
            ))}
          </p>
          {total > 1 ? (
            <div className="sc-prog" aria-hidden="true">
              <span className="sc-en" dir="ltr" data-prog-count>01 / {String(total).padStart(2, '0')}</span>
              <span className="sc-prog__b"><i data-prog-bar /></span>
              <span data-prog-label>גללו</span>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
