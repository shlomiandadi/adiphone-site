import { Fragment } from 'react';
import Link from 'next/link';
import type { Hero3DProps, HeroTheme } from './types';
import { t } from '../../t8/cx';

/** Small label on the stage, per theme (category names already used in the site menu). */
const THEME_LABEL: Partial<Record<HeroTheme, string>> = {
  'web-development': 'בניית אתרים',
  seo: 'קידום אורגני',
  ppc: 'קמפיינים ממומנים',
  'aeo-geo': 'AEO / GEO',
  ecommerce: 'חנויות אונליין',
  wordpress: 'וורדפרס',
  'ui-design': 'UI/UX',
  apps: 'אפליקציות',
  software: 'פיתוח תוכנה',
  ai: 'פתרונות AI',
  analytics: 'אנליטיקס',
  cloud: 'ענן',
  local: 'בניית אתרים',
  pricing: 'מחירון',
  about: 'Top Webstack',
  contact: 'צור קשר',
  portfolio: 'תיק עבודות',
  blog: 'בלוג',
  services: 'שירותים',
  'chatgpt-ads': 'ChatGPT Ads',
};

function textOf(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    return textOf((node as { props: { children?: React.ReactNode } }).props.children);
  }
  return '';
}

/**
 * 8.1 page hero ("hz"): headline column + an exploded stack of layers.
 * The layers only repeat words that are already on the page (theme label, price line),
 * so nothing new is claimed. Server component; motion comes from app/t8/Motion.
 */
export default function Hero3D({
  theme,
  title,
  subtitle,
  priceLine,
  eyebrow,
  extraHeading,
  extraHeadingAs = 'h2',
  ctas = [],
  cityName,
  mark = null,
  stage,
  stageHtml,
  marquee,
  facts,
  children,
}: Hero3DProps) {
  const ExtraTag = extraHeadingAs;
  const chips = (priceLine || '')
    .split(/\s*[·|]\s*/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);
  const label = cityName || THEME_LABEL[theme] || 'Top Webstack';
  const titleText = textOf(title);
  const size = titleText.length > 46 ? 'xs' : titleText.length > 30 ? 's' : 'm';

  return (
    <section className={t('hz', `th-${theme}`)}>
      <div className={t('floor')} aria-hidden="true" />
      {mark}
      <div className={t('w')}>
        <div className={t('tx')}>
          {eyebrow ? (
            <div className={t('k')}>
              <i />
              {eyebrow}
            </div>
          ) : null}
          <h1 className={t(size)}>
            <span className={t('ln')}>{title}</span>
          </h1>
          {extraHeading ? <ExtraTag className={t('hzx')}>{extraHeading}</ExtraTag> : null}
          {priceLine ? <p className={t('hpl')}>{priceLine}</p> : null}
          {subtitle ? <div className={t('lead')}>{subtitle}</div> : null}
          {children}
          {ctas.length > 0 ? (
            <div className={t('cta')}>
              {ctas.map((cta, i) => {
                const className = t('btn mag', cta.variant === 'secondary' || i > 0 ? 'o' : 'wh');
                const inner = (
                  <>
                    {cta.label}
                    {cta.variant !== 'secondary' && i === 0 ? (
                      <span className={t('ar')} aria-hidden="true">
                        {' '}
                        ←
                      </span>
                    ) : null}
                  </>
                );
                if (cta.external || cta.href.startsWith('tel:') || cta.href.startsWith('http')) {
                  return (
                    <a key={cta.href + cta.label} href={cta.href} data-cta="true" data-cta-location="hero" className={className}>
                      {inner}
                    </a>
                  );
                }
                return (
                  <Link
                    key={cta.href + cta.label}
                    href={cta.href}
                    prefetch={false}
                    data-cta="true"
                    data-cta-location="hero"
                    className={className}
                  >
                    {inner}
                  </Link>
                );
              })}
            </div>
          ) : null}
          {facts && facts.length ? (
            <div className={t('facts')}>
              {facts.map((f, i) => (
                <div key={i}>
                  <b>{f.value}</b>
                  {f.label}
                </div>
              ))}
            </div>
          ) : null}
        </div>
        {stageHtml ? (
          <div className={t('stg')} aria-hidden="true" dangerouslySetInnerHTML={{ __html: stageHtml }} />
        ) : stage ? (
          <div className={t('stg')} aria-hidden="true">
            {stage}
          </div>
        ) : (
        <div className={t('stg')} aria-hidden="true">
          <div className={t('xpl')}>
            <div className={t('sc')} data-d="22">
              <div className={t('pl p1 hzp')} style={{ ['--z' as string]: 0 }}>
                <div className={t('hzw')}>
                  <i />
                  <i />
                  <i />
                </div>
                <div className={t('hzb')}>
                  <img src="/brand/logo-symbol.svg" alt="" width={72} height={72} />
                  <span>{titleText}</span>
                </div>
              </div>
              <div className={t('pl p2')} style={{ ['--z' as string]: 110 }}>
                <div className={t('hx4')}>Top Webstack</div>
                <b>{label}</b>
              </div>
              {chips.length ? (
                <div className={t('pl p3')} style={{ ['--z' as string]: 190 }}>
                  <div className={t('chips')}>
                    {chips.slice(0, 2).map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                </div>
              ) : null}
              {chips.length > 2 ? (
                <div className={t('pl p4')} style={{ ['--z' as string]: 260 }}>
                  <div className={t('chips')}>
                    {chips.slice(2).map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
        )}
      </div>
      {marquee && marquee.length ? (
        <div className={t('mq')} aria-hidden="true">
          <div className={t('tr')}>
            {[...marquee, ...marquee].map((m, i) => (
              <Fragment key={i}>
                <span>{m}</span>
                <i>/</i>
              </Fragment>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
