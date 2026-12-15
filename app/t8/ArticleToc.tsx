'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

type Item = { id: string; text: string };

/**
 * Sticky table of contents + reading progress for inner pages that keep their own JSX
 * (service pages and others that open with the shared hero). Built from the page's own H2s.
 * Wide screens only; the headings themselves are not changed (an id is added only when missing).
 */
export default function ArticleToc() {
  const pathname = usePathname();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState('');
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setItems([]);
    const main = document.getElementById('main-content');
    const hero = main?.querySelector('.t8-hz');
    if (!main || !hero || main.querySelector('.t8-tpl')) return;
    // only text pages (articles, service pages, legal) - never listing pages such as the portfolio or blog index
    const textPage = /^\/(blog\/[^/]+|services\/[^/]+|about|privacy-policy|terms|accessibility-statement|data-deletion)\/?$/.test(
      pathname || ''
    );
    if (!textPage) return;
    const heads = Array.from(main.querySelectorAll<HTMLHeadingElement>('.t8-hz ~ * h2')).filter(
      (h) => h.offsetParent !== null && (h.textContent || '').trim().length > 1 && !h.closest('a, article, li')
    );
    if (heads.length < 3 || heads.length > 14) return;
    const list = heads.map((h, i) => {
      if (!h.id) h.id = `sec-${i + 1}`;
      return { id: h.id, text: (h.textContent || '').trim() };
    });
    setItems(list);

    const footer = document.querySelector('footer');
    const onScroll = () => {
      const heroBottom = hero.getBoundingClientRect().bottom;
      const footTop = footer ? footer.getBoundingClientRect().top : Infinity;
      setShow(heroBottom < 80 && footTop > window.innerHeight * 0.6);
      const start = hero.getBoundingClientRect().bottom + window.scrollY;
      const end = (footer ? footer.getBoundingClientRect().top + window.scrollY : document.body.scrollHeight) - window.innerHeight;
      setProgress(Math.max(0, Math.min(1, (window.scrollY - start) / Math.max(1, end - start))));
      let cur = list[0].id;
      for (const h of heads) if (h.getBoundingClientRect().top < window.innerHeight * 0.35) cur = h.id;
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  if (!items.length) return null;
  return (
    <nav className={`t8-atoc${show ? ' t8-on' : ''}`} aria-label="תוכן עניינים" aria-hidden={!show || undefined}>
      <p className="t8-atoc-h">תוכן עניינים</p>
      <span className="t8-atoc-pb" aria-hidden="true">
        <i style={{ transform: `scaleX(${progress})` }} />
      </span>
      <ol>
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className={active === it.id ? 't8-on' : undefined} tabIndex={show ? 0 : -1} aria-current={active === it.id ? 'true' : undefined}>
              <i>{String(i + 1).padStart(2, '0')}</i>
              {it.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
