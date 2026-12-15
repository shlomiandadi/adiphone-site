/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { t } from '../cx';
import { Arrow, LitWords, SectionHead, Split, Stars, pad2 } from '../ui';
import { PHONE_DISPLAY, PHONE_TEL, PRICING_PACKAGES } from '../../../lib/pricing';
import { GOOGLE_MAPS_REVIEWS_URL, GOOGLE_RATING, SITE_REVIEWS } from '../../../lib/reviews';
import { CITY_SERVICE_AREAS, EXTRA_SERVICE_AREA_LINKS } from '../../../lib/service-areas';
import { WEB_DEV_NICHE_HUB_CARDS, WEB_DEV_NICHE_HUB_HEADING, WEB_DEV_NICHE_HUB_SUBTITLE } from '../../../lib/web-dev-niche-hub';
import { FEATURED_HOME_POSTS } from '../../../lib/related-content';
import { homeFaqItems } from '../../data/homeFaq';
import { cld, splitName, type ShowcaseProject } from '../../components/showcase/data';
import LeadForm from '../../components/LeadForm';
import { SERVICES_HUB } from '../data/services-hub';
import {
  ADDRESS_LINE,
  CONTACT_EMAILS,
  CONTACT_INTRO,
  HOME_SERVICES,
  HOME_SERVICES_SUBTITLE,
  HOURS_LINE,
  ONE_DAY_LINE,
  ONE_DAY_TITLE,
  PROCESS_STEPS,
  REPLY_FULL,
  REPLY_LINE,
  TEAM,
  TECHNOLOGIES,
  TECH_INTRO,
} from '../data/home';

export type HomePost = { slug: string; title: string; excerpt?: string | null; createdAt: string | Date };

const PHONE_SLUGS = new Set(['panda-bot']);
const shot = (p: ShowcaseProject, w: number) =>
  PHONE_SLUGS.has(p.slug)
    ? cld(p.image, `c_fill,g_north,w_${Math.round(w / 2)},h_${Math.round((w / 2) * (758 / 366))},f_auto,q_auto`)
    : cld(p.image, `c_fill,g_north,w_${w},h_${Math.round(w / 1.5)},f_auto,q_auto:eco`);

function Frame({
  p,
  w,
  alt = '',
  eager,
  priority,
  sizes,
}: {
  p: ShowcaseProject;
  w: number;
  alt?: string;
  eager?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  const phone = PHONE_SLUGS.has(p.slug);
  const src = shot(p, w) || '';
  if (phone)
    return (
      <div className={t('fr ph')}>
        <img src={src} alt={alt} width={366} height={758} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </div>
    );
  return (
    <div className={t('fr')}>
      <div className={t('bar')}>
        <i />
        <i />
        <i />
      </div>
      <img
        src={src}
        srcSet={sizes ? `${shot(p, 360)} 360w, ${shot(p, 540)} 540w` : undefined}
        sizes={sizes}
        alt={alt}
        width={w}
        height={Math.round(w / 1.5)}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </div>
  );
}

/* ---------- hero ---------- */
function Hero({ projects }: { projects: ShowcaseProject[] }) {
  const withImages = projects.filter((p) => p.image);
  // the wall is decorative: browser-frame screenshots only (a tall phone shot would become the LCP element)
  const wallSrc = withImages.filter((p) => !PHONE_SLUGS.has(p.slug));
  const wall = wallSrc.length ? Array.from({ length: 15 }, (_, i) => wallSrc[i % wallSrc.length]) : [];
  const cols = [wall.slice(0, 5), wall.slice(5, 10), wall.slice(10, 15)];
  const featured = withImages.find((p) => !PHONE_SLUGS.has(p.slug)) || withImages[0];
  const landing = PRICING_PACKAGES.find((p) => p.id === 'landing')!;
  const brochure = PRICING_PACKAGES.find((p) => p.id === 'brochure')!;
  const [fName, fSub] = featured ? splitName(featured.name) : ['', null];
  return (
    <section className={t('hero')} id="t8-hero" aria-labelledby="t8-h1">
      <div className={t('stick')}>
        <div className={t('light')} id="t8-lt" aria-hidden="true" />
        <div className={t('light c')} aria-hidden="true" />
        <div className={t('spot')} id="t8-spot" aria-hidden="true" />
        <canvas className={t('dust')} id="t8-dust" aria-hidden="true" />
        {wall.length ? (
          <div className={t('wbox')} aria-hidden="true">
            <div className={t('stage')}>
              <div className={t('wall')} id="t8-wall">
                {cols.map((col, c) => (
                  <div key={c} className={t('col', `c${c + 1}`)}>
                    {col.map((p, i) => (
                      <Frame key={`${p.slug}-${i}`} p={p} w={540} sizes="(max-width: 1199px) 180px, 270px" eager={c === 1 && i < 2} priority={c === 1 && i === 0} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className={t('fade l')} />
            <div className={t('fade b')} />
          </div>
        ) : null}
        <div className={t('htxt')} id="t8-htxt">
          <h2 className={t('eye')}>
            <i aria-hidden="true" />
            סוכנות דיגיטל מפרדס חנה
          </h2>
          <h1 id="t8-h1">
            <span className={t('ln')}>
              <span>בניית וקידום </span>
            </span>
            <span className={t('ln')}>
              <span>אתרים לעסקים </span>
            </span>
            <span className={t('ln s')}>
              <span>– Top Webstack</span>
            </span>
          </h1>
          <p className={t('lead')}>אנחנו מספקים לעסקים בניית אתרים, קידום בגוגל (SEO), קמפיינים ממומנים וקידום במנועי AI</p>
          <p className={t('prices')}>
            <span>
              {landing.name} <b>{landing.priceLabel}</b>
            </span>
            <span>
              {brochure.name} <b>{brochure.priceLabel}</b>
            </span>
            <span>
              <b>מוכן ביום אחד</b>
            </span>
          </p>
          <div className={t('cta')} data-cta-location="hero">
            <Link className={t('btn wh mag')} href="/contact" prefetch={false} data-cta="true">
              צור קשר <Arrow />
            </Link>
            <Link className={t('btn o mag')} href="/portfolio" prefetch={false}>
              הפרויקטים שלנו
            </Link>
          </div>
          <a className={t('rate')} href={GOOGLE_MAPS_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
            <span className={t('n')}>{GOOGLE_RATING.ratingValue}</span>
            <Stars />
            <span className={t('rl')}>
              <b>{GOOGLE_RATING.reviewCount} ביקורות</b>
              <br />
              בגוגל
            </span>
          </a>
        </div>
        {featured ? (
          <div className={t('reveal')} id="t8-rvl">
            <img src={shot(featured, 1600) || ''} alt="" loading="lazy" decoding="async" width={1600} height={1067} />
            <div className={t('rc')}>
              <div>
                <div className={t('num')}>
                  <bdi dir="ltr">01 / {pad2(Math.min(4, withImages.length))}</bdi>
                </div>
                <p className={t('hx3')}>{fName}</p>
                {fSub ? <p>{fSub}</p> : null}
              </div>
              <Link className={t('btn wh')} href={`/portfolio/${featured.slug}`} prefetch={false}>
                לצפייה בפרויקט <Arrow />
              </Link>
            </div>
          </div>
        ) : null}
        <div className={t('hint')} aria-hidden="true">
          <i />
          גלול למטה
        </div>
        <div className={t('grain')} aria-hidden="true" />
      </div>
    </section>
  );
}

/* ---------- ticker + statement ---------- */
function Ticker() {
  const items = HOME_SERVICES.map((s) => s.title);
  const row = (k: string) =>
    items.map((s, i) => (
      <span key={`${k}${i}`}>
        <span className={t(i % 2 ? 'dim' : '')}>{s}</span>
        <i />
      </span>
    ));
  return (
    <div className={t('tick')} aria-hidden="true">
      <div className={t('tr')}>
        {row('a')}
        {row('b')}
      </div>
    </div>
  );
}

function Statement() {
  const landing = PRICING_PACKAGES.find((p) => p.id === 'landing')!;
  const brochure = PRICING_PACKAGES.find((p) => p.id === 'brochure')!;
  const text = `אנחנו מספקים לעסקים בניית אתרים, קידום בגוגל (SEO), קמפיינים ממומנים וקידום במנועי AI · ${landing.name} ${landing.priceLabel} · ${brochure.name} ${brochure.priceLabel} · מוכן ביום אחד`;
  return (
    <section className={t('say')} aria-label="מה אנחנו עושים">
      <div className={t('w')}>
        <p className={t('sw')}>
          <LitWords text={text} highlight={/אתרים|SEO|AI|₪/} />
        </p>
      </div>
    </section>
  );
}

/* ---------- projects ---------- */
function Projects({ projects }: { projects: ShowcaseProject[] }) {
  const cases = projects.filter((p) => p.image).slice(0, 4);
  const rest = projects.filter((p) => !cases.includes(p)).slice(0, 6);
  const total = cases.length + (rest.length ? 1 : 0);
  return (
    <section className={t('cases')} id="t8-cases" aria-labelledby="t8-cases-h">
      <div className={t('pin')}>
        <div className={t('w chd')}>
          <div>
            <div className={t('k')}>
              <i />
              תיק עבודות
            </div>
            <h2 id="t8-cases-h" className={t('split')}>
              <Split text="הפרויקטים שלנו" />
            </h2>
          </div>
          <Link className={t('more mag')} href="/portfolio" prefetch={false}>
            לכל הפרויקטים <Arrow />
          </Link>
        </div>
        <div className={t('track')} id="t8-track">
          {cases.map((p, i) => (
            <article key={p.slug} className={t('case w')}>
              <div className={t('ct')}>
                <div className={t('cn')}>{pad2(i + 1)}</div>
                <h3>{p.name}</h3>
                {p.description ? <p>{p.description}</p> : null}
                {p.technologies?.length ? (
                  <div className={t('chips')}>
                    {p.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} dir="auto">
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
                <Link className={t('btn wh mag')} href={`/portfolio/${p.slug}`} prefetch={false}>
                  לצפייה בפרויקט <Arrow />
                </Link>
              </div>
              <div className={t('media tilt', PHONE_SLUGS.has(p.slug) && 'phm')} data-cur="צפייה">
                <Frame p={p} w={1080} alt={p.name} />
              </div>
            </article>
          ))}
          {rest.length ? (
            <article className={t('case idx w')}>
              <div className={t('ct')}>
                <div className={t('cn')}>+</div>
                <p className={t('hx3')}>עוד מהתיק</p>
                <Link className={t('btn wh mag')} href="/portfolio" prefetch={false}>
                  לכל הפרויקטים <Arrow />
                </Link>
              </div>
              <div className={t('media idxl')}>
                {rest.map((p) => {
                  const [a, b] = splitName(p.name);
                  return (
                    <Link key={p.slug} href={`/portfolio/${p.slug}`} prefetch={false}>
                      <b>{a}</b>
                      {b ? <span>{b}</span> : null}
                    </Link>
                  );
                })}
              </div>
            </article>
          ) : null}
        </div>
        <div className={t('prog')} aria-hidden="true">
          <span id="t8-cnt" dir="ltr">
            01 / {pad2(total)}
          </span>
          <span className={t('b')}>
            <i id="t8-pbar" />
          </span>
          <span>גללו</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- reviews ---------- */
function Reviews() {
  const n = SITE_REVIEWS.length;
  return (
    <section className={t('rev')} id="t8-rev" aria-labelledby="t8-rev-h">
      <div className={t('disc')} id="t8-disc" aria-hidden="true" />
      <div className={t('w')}>
        <div className={t('rtop')}>
          <div className={t('five rv')} aria-hidden="true">
            {GOOGLE_RATING.ratingValue}
          </div>
          <div className={t('r2 rv')}>
            <Stars label={`דירוג ${GOOGLE_RATING.ratingValue} מתוך 5`} />
            <p>
              דירוג ממוצע מ-<b>{GOOGLE_RATING.reviewCount} ביקורות</b> בגוגל
            </p>
            <h2 id="t8-rev-h" className={t('split')}>
              <Split text="ביקורות של לקוחות בגוגל" />
            </h2>
            <a className={t('more')} href={GOOGLE_MAPS_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
              לכל הביקורות בגוגל <Arrow />
            </a>
          </div>
        </div>
      </div>
      <div className={t('bigq')} id="t8-bigq">
        <div className={t('qm')} aria-hidden="true">
          &quot;
        </div>
        {SITE_REVIEWS.map((r, i) => (
          <figure key={r.name} className={t('bq', i === 0 && 'on')}>
            <blockquote className={t(i === 0 && 'in')}>&quot;{r.text}&quot;</blockquote>
            <figcaption>
              <b>{r.name}</b> · ביקורת בגוגל ·{' '}
              <bdi dir="ltr">
                {pad2(i + 1)} / {pad2(n)}
              </bdi>
            </figcaption>
          </figure>
        ))}
        <div className={t('qdots')} aria-hidden="true">
          {SITE_REVIEWS.map((r, i) => (
            <i key={r.name} className={t(i === 0 && 'on')} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- the two promises ---------- */
const RING = 'מוכן ביום אחד · דף נחיתה · אתר תדמית · ';
function Stamp({ big = true }: { big?: boolean }) {
  const ch = Array.from(RING);
  const r = big ? 170 : 74;
  return (
    <div className={t('stp7', big && 'l')} role="img" aria-label="מוכן ביום אחד">
      <div className={t('rt7')} aria-hidden="true">
        {ch.map((c, i) => (
          <span key={i} style={{ transform: `rotate(${(-(360 / ch.length) * i).toFixed(2)}deg) translateY(-${r}px)` }}>
            {c === ' ' ? ' ' : c}
          </span>
        ))}
      </div>
      <div className={t('ctr')}>
        <b>1</b>
        <span>יום</span>
      </div>
    </div>
  );
}

export function Clock({ big = true }: { big?: boolean }) {
  return (
    <div className={t('clk7', big && 'l')} role="img" aria-label={REPLY_LINE}>
      <svg viewBox="-100 -100 200 200" aria-hidden="true">
        <path className={t('sct')} fill="#1F4FE0" d="M0 0 L0 -92 A92 92 0 0 1 79.67 -46 Z" />
      </svg>
      <div className={t('tk')} aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} style={{ transform: `rotate(${i * 30}deg)` }} />
        ))}
      </div>
      <div className={t('hh')} />
      <div className={t('mh')} />
      <div className={t('cc')} />
      <div className={t('lb')}>
        <b>2</b>
        <span>שעות</span>
      </div>
    </div>
  );
}
export { Stamp };

function Promises() {
  return (
    <section className={t('zs pr7')} aria-label="מוכן ביום אחד · מענה תוך שעתיים">
      <div className={t('w')}>
        <div className={t('pm7 rz')}>
          <div className={t('ob')}>
            <Stamp />
          </div>
          <div className={t('tx')}>
            <p className={t('h2x')}>{ONE_DAY_TITLE}</p>
            <p>{ONE_DAY_LINE}</p>
          </div>
        </div>
        <div className={t('pm7 rv rz')}>
          <div className={t('ob')}>
            <Clock />
          </div>
          <div className={t('tx')}>
            <p className={t('h2x')}>{REPLY_LINE}</p>
            <p>{REPLY_FULL}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- services tabs ---------- */
function ServicesTabs({ projects }: { projects: ShowcaseProject[] }) {
  const img = projects.find((p) => p.image && !PHONE_SLUGS.has(p.slug));
  const chips = (link: string) => SERVICES_HUB.find((s) => s.link === link)?.features ?? [];
  return (
    <section className={t('zs dk sheet')} aria-labelledby="t8-srv-h">
      <div className={t('w')}>
        <SectionHead
          index="04"
          title="השירותים שלנו"
          id="t8-srv-h"
          side={
            <>
              {HOME_SERVICES_SUBTITLE}
              <br />
              <Link className={t('more')} href="/services" prefetch={false}>
                לכל השירותים שלנו <Arrow />
              </Link>
            </>
          }
        />
        <div className={t('tb7 rz')} data-tb7>
          <div className={t('ls')} role="tablist" aria-label="השירותים שלנו">
            {HOME_SERVICES.map((s, i) => (
              <button
                key={s.link}
                className={t('t', i === 0 && 'on')}
                type="button"
                role="tab"
                aria-selected={i === 0}
                aria-controls={`t8-tp-${i}`}
                id={`t8-tt-${i}`}
                tabIndex={i === 0 ? 0 : -1}
              >
                <i>{pad2(i + 1)}</i>
                <b>{s.title}</b>
                <span className={t('br')}>
                  <u />
                </span>
              </button>
            ))}
          </div>
          <div className={t('pn')}>
            {HOME_SERVICES.map((s, i) => {
              const f = chips(s.link);
              return (
                <div key={s.link} className={t('p', i === 0 && 'on')} role="tabpanel" id={`t8-tp-${i}`} aria-labelledby={`t8-tt-${i}`}>
                  <div className={t('no')} aria-hidden="true">
                    {pad2(i + 1)}
                  </div>
                  <div className={t('vis')} aria-hidden="true">
                    {i === 0 && img ? (
                      <img src={shot(img, 900) || ''} alt="" loading="lazy" width={900} height={600} />
                    ) : i === 1 ? (
                      <div className={t('ladder')}>
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                    ) : i === 3 ? (
                      <div className={t('bub')}>
                        {f.map((x) => (
                          <span key={x}>{x}</span>
                        ))}
                      </div>
                    ) : (
                      <div className={t('words')}>
                        {f.slice(0, 3).map((x) => (
                          <span key={x} dir="auto">
                            {x}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className={t('bd')}>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                    {f.length ? (
                      <div className={t('chips6')}>
                        {f.map((x) => (
                          <span key={x} dir="auto">
                            {x}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <Link className={t('go')} href={s.link} prefetch={false}>
                      לעמוד השירות ←
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <p className={t('inl')}>
          מחפשים <Link href="/services/web-development">בניית אתרים</Link>, <Link href="/services/web-development">אתרי תדמית לעסקים</Link> או{' '}
          <Link href="/services/aeo-geo">קידום במנועי AI (AEO ו-GEO)</Link> או{' '}
          <Link href="/services/chatgpt-business-hub">הקמת עסק ב-ChatGPT Business Hub</Link>?
        </p>
      </div>
    </section>
  );
}

/* ---------- process ---------- */
function Process() {
  return (
    <section className={t('zs wt sheet')} aria-labelledby="t8-proc-h">
      <div className={t('w')}>
        <SectionHead index="05" title="תהליך העבודה שלנו" id="t8-proc-h" />
        <div className={t('s6w')}>
          <div className={t('ln')}>
            <i />
          </div>
          <ol className={t('steps6')}>
            {PROCESS_STEPS.map((s, i) => (
              <li key={s.title} className={t('st rz')}>
                <span className={t('dot')} />
                <div className={t('c6 tilt')}>
                  <div className={t('n')}>{pad2(i + 1)}</div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <div className={t('big')} aria-hidden="true">
                    {i + 1}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- industries + areas ---------- */
const RADAR_POS = [
  [63, 30],
  [36, 24],
  [28, 52],
  [70, 64],
  [43, 78],
  [80, 40],
  [18, 30],
  [58, 88],
  [15, 72],
  [50, 12],
];
function Areas() {
  const areas = CITY_SERVICE_AREAS.filter((c) => !c.href.endsWith('pardes-hana'));
  const home = CITY_SERVICE_AREAS.find((c) => c.href.endsWith('pardes-hana'));
  return (
    <section className={t('zs nv sheet')} aria-labelledby="t8-niche-h">
      <div className={t('w')}>
        <div className={t('cg2')}>
          <div>
            <SectionHead index="06" title={WEB_DEV_NICHE_HUB_HEADING} id="t8-niche-h" small />
            <p className={t('lead rz')}>{WEB_DEV_NICHE_HUB_SUBTITLE}</p>
            <div className={t('rows7 dk sm')} data-st>
              {WEB_DEV_NICHE_HUB_CARDS.map((c, i) => (
                <Link key={c.href} className={t('r7')} href={c.href} prefetch={false} data-lab="לעמוד">
                  <span className={t('no')}>{pad2(i + 1)}</span>
                  <h3>{c.name}</h3>
                  <div className={t('dd')}>
                    <p>{c.benefit}</p>
                  </div>
                  <span className={t('go')} aria-hidden="true">
                    ←
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className={t('arh rz')}>אזורי שירות</h2>
            <p className={t('lead rz')}>בניית אתרים לעסקים בשרון, בחוף הכרמל ובצפון — עמוד ייעודי לכל אזור.</p>
            <div className={t('radar rz')}>
              <div className={t('rc')} style={{ width: 220, height: 220 }} />
              <div className={t('rc')} style={{ width: 400, height: 400 }} />
              <div className={t('rc')} style={{ width: 600, height: 600 }} />
              <div className={t('sweep')} aria-hidden="true" />
              {home ? (
                <Link className={t('hq')} href={home.href} prefetch={false}>
                  <b>{home.name}</b>
                  <span>{ADDRESS_LINE}</span>
                </Link>
              ) : null}
              {areas.map((c, i) => (
                <Link
                  key={c.href}
                  className={t('pt6')}
                  href={c.href}
                  prefetch={false}
                  style={{ left: `${RADAR_POS[i % RADAR_POS.length][0]}%`, top: `${RADAR_POS[i % RADAR_POS.length][1]}%` }}
                >
                  <i />
                  {c.name.replace(/^בניית אתרים ב/, '')}
                  <span className="sr-only"> – {c.name}</span>
                </Link>
              ))}
            </div>
            <ul className={t('xl')}>
              {EXTRA_SERVICE_AREA_LINKS.map((x) => (
                <li key={x.href}>
                  <Link href={x.href} prefetch={false}>
                    {x.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- technologies ---------- */
function Tech() {
  const row = (k: string) =>
    TECHNOLOGIES.map((x) => (
      <span key={k + x}>
        <span dir="ltr">{x}</span>
        <i>/</i>
      </span>
    ));
  return (
    <section className={t('techs')} aria-labelledby="t8-tech-h">
      <div className={t('w')}>
        <h2 id="t8-tech-h" className={t('th')}>
          הטכנולוגיות שלנו
        </h2>
        <p className={t('tp')}>
          {TECH_INTRO} <Link href="/services/chatgpt-business-hub">נוכחות העסק ב-ChatGPT</Link>.
        </p>
      </div>
      <div className={t('mq bl')} aria-hidden="true">
        <div className={t('tr')}>
          {row('a')}
          {row('b')}
        </div>
      </div>
      <ul className="sr-only">
        {TECHNOLOGIES.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- team ---------- */
function Team({ faqCount }: { faqCount: number }) {
  return (
    <section className={t('zs wt')} aria-labelledby="t8-team-h">
      <div className={t('w')}>
        <SectionHead index="07" title="הצוות שלנו" id="t8-team-h" />
        <div className={t('nm7 rz')}>
          <div>
            <b>{GOOGLE_RATING.ratingValue}</b>
            <span>דירוג בגוגל</span>
          </div>
          <div>
            <b>{GOOGLE_RATING.reviewCount}</b>
            <span>ביקורות בגוגל</span>
          </div>
          <div>
            <b>{faqCount}</b>
            <span>שאלות ותשובות באתר</span>
          </div>
        </div>
        <div className={t('tm7')}>
          {TEAM.map((m) => (
            <div key={m.name} className={t('pr rz')}>
              <div className={t('ini')} aria-hidden="true">
                {m.name[0]}
              </div>
              <div className={t('bd')}>
                <h3>{m.name}</h3>
                <div className={t('rl')}>{m.role}</div>
                <p>{m.bio}</p>
                <div className={t('sl')}>{m.skills.join(' / ')}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ (all answers in the server HTML) ---------- */
function Faq() {
  return (
    <section className={t('zs mi')} aria-labelledby="t8-faq-h">
      <div className={t('w')}>
        <SectionHead
          index="08"
          title="שאלות נפוצות"
          id="t8-faq-h"
          side={
            <>
              תשובות לשאלות הנפוצות ביותר על השירותים שלנו ב-Top Webstack
              <br />
              <Link className={t('more')} href="/faq" prefetch={false}>
                לכל השאלות <Arrow />
              </Link>
            </>
          }
        />
        <div className={t('acc6')}>
          {homeFaqItems.map((item, i) => (
            <details key={item.question} open={i === 0}>
              <summary>
                <span className={t('no')}>{pad2(i + 1)}</span>
                <span className={t('q')}>{item.question}</span>
              </summary>
              <div className={t('ans')}>{item.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- blog ---------- */
const fmt = (d: string | Date) =>
  new Date(d).toLocaleDateString('he-IL', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Jerusalem' });

function BlogList({ posts }: { posts: HomePost[] }) {
  return (
    <section className={t('zs dk sheet')} aria-labelledby="t8-blog-h">
      <div className={t('w')}>
        <SectionHead
          index="09"
          title="הבלוג שלנו"
          id="t8-blog-h"
          side={
            <>
              מהבלוג:{' '}
              {FEATURED_HOME_POSTS.map((item, i) => (
                <span key={item.href}>
                  {i > 0 ? ' · ' : null}
                  <Link href={item.href} prefetch={false}>
                    {item.label}
                  </Link>
                </span>
              ))}
              <br />
              <Link className={t('more')} href="/blog" prefetch={false}>
                לכל הבלוגים <Arrow />
              </Link>
            </>
          }
        />
        {posts.length ? (
          <div className={t('mg7')} data-st>
            {posts.map((p, i) => (
              <Link key={p.slug} className={t('m')} href={`/blog/${p.slug}`} prefetch={false}>
                <span className={t('dt')}>{fmt(p.createdAt)}</span>
                <span className={t('mc', `c${i % 3}`)} aria-hidden="true">
                  {p.title.split(/[:–-]/)[0].trim().split(/\s+/).slice(0, 3).join(' ')}
                </span>
                <div className={t('tt')}>
                  <h3 className={t('mt3')}>{p.title}</h3>
                  {p.excerpt ? <small>{p.excerpt}</small> : null}
                </div>
                <span className={t('go')} aria-hidden="true">
                  ←
                </span>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ---------- contact ---------- */
export function ContactBlock({ formName, title = 'צור קשר', headingId = 't8-contact-h' }: { formName: string; title?: string; headingId?: string }) {
  return (
    <section className={t('zs bl')} id="contact" aria-labelledby={headingId}>
      <div className={t('w')}>
        <div className={t('cta6')}>
          <div className={t('l rz')}>
            <h2 id={headingId}>{title}</h2>
            <p className={t('lead')}>{CONTACT_INTRO}</p>
            <a className={t('phone')} href={`tel:${PHONE_TEL}`} data-cta="true">
              <bdi dir="ltr">{PHONE_DISPLAY}</bdi>
            </a>
            <p className={t('meta')}>
              {HOURS_LINE} · {ADDRESS_LINE}
            </p>
            <p className={t('meta')}>
              {CONTACT_EMAILS.map((e, i) => (
                <span key={e}>
                  {i ? ' · ' : null}
                  <a href={`mailto:${e}`}>{e}</a>
                </span>
              ))}
            </p>
          </div>
          <div className={t('form')} id="contact-form">
            <p className={t('hx3')}>{REPLY_LINE}</p>
            <LeadForm formName={formName} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- page ---------- */
export default function Home({ projects, posts, faqCount }: { projects: ShowcaseProject[]; posts: HomePost[]; faqCount: number }) {
  return (
    <div className={t('home pg')}>
      <Hero projects={projects} />
      <Ticker />
      <Statement />
      {projects.length ? <Projects projects={projects} /> : null}
      <Reviews />
      <Promises />
      <ServicesTabs projects={projects} />
      <Process />
      <Areas />
      <Tech />
      <Team faqCount={faqCount} />
      <Faq />
      <BlogList posts={posts} />
      <ContactBlock formName="homepage_contact" />
    </div>
  );
}
