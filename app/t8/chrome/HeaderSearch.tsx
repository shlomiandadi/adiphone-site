'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { NavigationItem } from '../../components/navigation-data';
import SearchResult from '../../components/SearchResult';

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
      setActive((p) => (p < suggestions.length - 1 ? p + 1 : p));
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
      {open && suggestions.length > 0 ? (
        <div className="t8-srch-list">
          {suggestions.map((s, i) => (
            <SearchResult key={s.href} suggestion={s} isActive={i === active} onSelect={() => select(s)} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
