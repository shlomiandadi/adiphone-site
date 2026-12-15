'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { NavigationItem } from '../../components/navigation-data';

function kind(href: string) {
  if (href.startsWith('/services/bniyat-atarim-')) return 'אזור שירות';
  if (href.startsWith('/services')) return 'שירות';
  if (href.startsWith('/blog')) return 'בלוג';
  if (href.startsWith('/portfolio')) return 'תיק עבודות';
  if (href.startsWith('/faq')) return 'שאלות נפוצות';
  return 'עמוד';
}

/** Header search: same behaviour as the previous header (suggests pages from the menu, Enter opens the first/active one). */
export default function HeaderSearch({ items }: { items: NavigationItem[] }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const boxRef = useRef<HTMLDivElement>(null);

  const allPages = useMemo(
    () =>
      items.reduce((pages: { name: string; href: string }[], item) => {
        pages.push({ name: item.name, href: item.href });
        if (item.submenu) pages.push(...item.submenu.map((sub) => ({ name: sub.name, href: sub.href })));
        return pages;
      }, []),
    [items]
  );

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allPages.filter((p) => p.name.toLowerCase().includes(q) || p.href.toLowerCase().includes(q));
  }, [query, allPages]);

  const select = useCallback(
    (s: { name: string; href: string }) => {
      setQuery('');
      setOpen(false);
      router.push(s.href);
    },
    [router]
  );

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;
    const s = active >= 0 && active < suggestions.length ? suggestions[active] : suggestions[0];
    if (s) select(s);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((p) => (p < Math.min(suggestions.length, 8) - 1 ? p + 1 : p));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((p) => (p > 0 ? p - 1 : -1));
    } else if (e.key === 'Escape') {
      setOpen(false);
      setActive(-1);
    }
  };

  return (
    <div
      className="t8-srch"
      ref={boxRef}
      onBlur={(e) => {
        if (!boxRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <form onSubmit={submit} role="search">
        <input
          type="text"
          placeholder="חיפוש..."
          aria-label="חיפוש באתר"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
        <button type="submit" aria-label="חיפוש">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </form>
      {open && query.trim() ? (
        <div className="t8-srch-list" role="listbox" aria-label="תוצאות חיפוש">
          {suggestions.length ? (
            suggestions.slice(0, 8).map((s, i) => (
              <button
                key={s.href}
                type="button"
                role="option"
                aria-selected={i === active}
                className={i === active ? 't8-srch-it t8-srch-on' : 't8-srch-it'}
                onMouseEnter={() => setActive(i)}
                onClick={() => select(s)}
              >
                <b>{s.name}</b>
                <small>{kind(s.href)}</small>
              </button>
            ))
          ) : (
            <p className="t8-srch-none">לא נמצאו עמודים מתאימים</p>
          )}
        </div>
      ) : null}
    </div>
  );
}
