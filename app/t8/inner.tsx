/**
 * 8.1 building blocks for inner pages (p-*.html in the design files).
 * Markup only: every text comes from the page that uses them, so headings, links and copy stay the site's own.
 */
import type { ReactNode } from 'react';
import Link from 'next/link';
import { t } from './cx';
import { pad2 } from './ui';
import Toc6 from './Toc6';

export type Tone = 'wt' | 'mi' | 'dk' | 'nv' | 'bl';

/** A full-width band (`section.zs`). `sheet` rounds the top and tucks it under the band above. */
export function Band({
  tone = 'wt',
  sheet,
  tight,
  id,
  className,
  labelledBy,
  children,
}: {
  tone?: Tone;
  sheet?: boolean;
  tight?: boolean;
  id?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={[t('zs', tone, sheet && 'sheet', tight && 'tight'), className].filter(Boolean).join(' ')}>
      <div className={t('w')}>{children}</div>
    </section>
  );
}

/** Band head: outline number, kicker line, title (h2 by default), side text. */
export function BandHead({
  index,
  kicker,
  title,
  as = 'h2',
  id,
  side,
  small,
}: {
  index?: number | string;
  kicker?: ReactNode;
  title: ReactNode;
  as?: 'h2' | 'h3' | 'p';
  id?: string;
  side?: ReactNode;
  small?: boolean;
}) {
  const Tag = as;
  const ix = typeof index === 'number' ? pad2(index) : index;
  return (
    <div className={t('zh rz')}>
      {ix ? (
        <div className={t('ix')} aria-hidden="true">
          {ix}
        </div>
      ) : null}
      <div className={t('hb')}>
        {kicker ? <div className={t('kk')}>{kicker}</div> : null}
        <Tag id={id} className={t(as !== 'h2' && 'h2x', small && 'm')}>
          {title}
        </Tag>
      </div>
      {side ? <div className={t('side')}>{side}</div> : null}
    </div>
  );
}

/**
 * Article layout (`section.art`): sticky contents list built from the article's own h2s,
 * the text column, and an optional sticky summary box.
 */
export function Article({
  children,
  aside,
  toc = true,
  tocCta,
  id = 'art-body',
  lede,
}: {
  children: ReactNode;
  aside?: ReactNode;
  toc?: boolean;
  tocCta?: { text: string; href: string; label: string };
  id?: string;
  lede?: ReactNode;
}) {
  return (
    <section className={t('art')}>
      <div className={t('w')}>
        {toc ? <Toc6 target={id} cta={tocCta} /> : null}
        <article id={id} className={t('prose6')}>
          {lede ? <p className={t('lede')}>{lede}</p> : null}
          {children}
        </article>
        {aside ? <aside className={t('aside')}>{aside}</aside> : null}
      </div>
    </section>
  );
}

/** Summary box for the article aside: rows of big value + label. */
export function FactsBox({ title, rows }: { title: string; rows: { value: ReactNode; label: ReactNode }[] }) {
  return (
    <div className={t('box')}>
      <div className={t('hx4')}>{title}</div>
      {rows.map((r, i) => (
        <div key={i}>
          <b>{r.value}</b>
          {r.label}
        </div>
      ))}
    </div>
  );
}

/** FAQ accordion (`.acc6`). Question tag is configurable so existing heading levels stay as they were. */
export function Accordion({
  items,
  numbered = true,
  firstOpen = true,
  qAs,
}: {
  items: { q: ReactNode; a: ReactNode }[];
  numbered?: boolean;
  firstOpen?: boolean;
  qAs?: 'h3' | 'h4';
}) {
  const Q = qAs || 'span';
  return (
    <div className={t('acc6')}>
      {items.map((it, i) => (
        <details key={i} open={firstOpen && i === 0}>
          <summary>
            {numbered ? (
              <span className={t('no')} aria-hidden="true">
                {pad2(i + 1)}
              </span>
            ) : null}
            <Q className={t('q')}>{it.q}</Q>
          </summary>
          <div className={t('ans')}>{it.a}</div>
        </details>
      ))}
    </div>
  );
}

/** Numbered steps list inside an article (`.stp6`). */
export function StepList({ items }: { items: ReactNode[] }) {
  return (
    <div className={t('stp6')}>
      {items.map((s, i) => (
        <div key={i}>
          <i>{pad2(i + 1)}</i>
          {s}
        </div>
      ))}
    </div>
  );
}

/** Card (`.c6`): number, title, text, optional link. */
export function Card({
  n,
  title,
  titleAs = 'h3',
  children,
  href,
  go,
  tone,
  big,
  className,
}: {
  n?: number | string;
  title?: ReactNode;
  titleAs?: 'h3' | 'h4' | 'p' | 'div';
  children?: ReactNode;
  href?: string;
  go?: string;
  tone?: 'hl' | 'nv';
  big?: string;
  className?: string;
}) {
  const T = titleAs;
  const num = typeof n === 'number' ? pad2(n) : n;
  return (
    <div className={[t('c6 rz', tone), className].filter(Boolean).join(' ')}>
      {num ? <div className={t('n')}>{num}</div> : null}
      {title ? <T className={titleAs === 'p' || titleAs === 'div' ? t('hx3') : undefined}>{title}</T> : null}
      {children}
      {href ? (
        <Link href={href} prefetch={false} className={t('go')}>
          {go || 'לפרטים'}
        </Link>
      ) : null}
      {big ? (
        <span className={t('big')} aria-hidden="true">
          {big}
        </span>
      ) : null}
    </div>
  );
}

/** Responsive card grid (2/3/4 columns on desktop, 1 on phones). */
export function Grid({ cols = 3, children, className }: { cols?: 1 | 2 | 3 | 4; children: ReactNode; className?: string }) {
  return <div className={[t('g8', `g8-${cols}`), className].filter(Boolean).join(' ')}>{children}</div>;
}

/** Pill list (`.chips6`), links or plain labels. */
export function Chips({ items, big }: { items: { label: ReactNode; href?: string }[]; big?: boolean }) {
  return (
    <div className={t('chips6', big && 'big')}>
      {items.map((c, i) =>
        c.href ? (
          <Link key={i} href={c.href} prefetch={false}>
            {c.label}
          </Link>
        ) : (
          <span key={i}>{c.label}</span>
        )
      )}
    </div>
  );
}

/** Big check list (two columns on desktop). */
export function Checks({ items }: { items: ReactNode[] }) {
  return (
    <ul className={t('chk8')}>
      {items.map((it, i) => (
        <li key={i}>
          <span className={t('ck')} aria-hidden="true">
            ✓
          </span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
