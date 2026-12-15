'use client';

/**
 * Contents list for the 8.1 article layout (`nav.toc6`): built from the article's h2s after render,
 * follows the section being read, and fills a progress bar. Hidden when the article has fewer than 3 h2s.
 */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { t } from './cx';

type Item = { id: string; text: string };

export default function Toc6({ target, cta }: { target: string; cta?: { text: string; href: string; label: string } }) {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const art = document.getElementById(target);
    if (!art) return;
    const pick = (sel: string) =>
      Array.from(art.querySelectorAll<HTMLHeadingElement>(sel)).filter(
        (h) => (h.textContent || '').trim().length > 1 && !h.closest('details, .t8-c6, .t8-mini6')
      );
    // short articles: fall back to h2 + h3 so the list still guides the reader
    let heads = pick('h2');
    if (heads.length < 3) heads = pick('h2, h3');
    const list = heads.map((h, i) => {
      if (!h.id) h.id = `s-${i + 1}`;
      return { id: h.id, text: (h.textContent || '').trim() };
    });
    setItems(list);
    if (!list.length) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-20% 0px -70% 0px' }
    );
    heads.forEach((h) => io.observe(h));
    const onScroll = () => {
      const r = art.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.5;
      setProgress(Math.max(0, Math.min(1, total > 0 ? -r.top / total : 0)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [target]);

  if (items.length < 3) return null;
  return (
    <nav className={t('toc6')} aria-label="תוכן עניינים">
      <div className={t('hx4')} aria-hidden="true">
        תוכן עניינים
      </div>
      {items.map((it, i) => (
        <a key={it.id} href={`#${it.id}`} className={active === it.id ? t('on') : undefined}>
          <i>{String(i + 1).padStart(2, '0')}</i>
          {it.text}
        </a>
      ))}
      <div className={t('pb')} aria-hidden="true">
        <i style={{ width: `${(progress * 100).toFixed(1)}%` }} />
      </div>
      {cta ? (
        <div className={t('tcta')}>
          <b>{cta.text}</b>
          <Link href={cta.href} prefetch={false} className={t('btn wh')}>
            {cta.label}
          </Link>
        </div>
      ) : null}
    </nav>
  );
}
