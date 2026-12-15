'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { t } from '../t8/cx';
import { pad2 } from '../t8/ui';

type Topic = { topic: string; titleHe: string; count: number; descriptionHe: string };

const GROUPS: { title: string; topics: string[] }[] = [
  {
    title: 'בונים אתר או מערכת',
    topics: ['web-development', 'local-areas', 'verticals', 'ecommerce', 'ui-software-analytics-cloud', 'mobile-apps', 'landing-page', 'crm', 'digital-business-card', 'sentry-guard'],
  },
  { title: 'לפני שמתחילים', topics: ['general', 'glossary', 'ownership-hosting-security', 'pricing', 'objections'] },
  { title: 'נמצאים בגוגל וב-AI', topics: ['seo', 'chatgpt-business-hub', 'aeo-geo', 'local-seo'] },
  { title: 'מביאים לקוחות בתשלום', topics: ['ppc', 'chatgpt-ads', 'social'] },
  { title: 'חוסכים זמן עם AI', topics: ['ai-bots', 'automation'] },
];

/** FAQ topic navigator (design 8.1): grouped rows with a count bar, topic search, and a preview pane. */
export default function FaqTopics({ topics, total }: { topics: Topic[]; total: number }) {
  const groups = useMemo(() => {
    const byKey = new Map(topics.map((tp) => [tp.topic, tp]));
    const used = new Set<string>();
    const out = GROUPS.map((g) => {
      const items = g.topics.map((k) => byKey.get(k)).filter(Boolean) as Topic[];
      items.forEach((i) => used.add(i.topic));
      return { title: g.title, items };
    });
    const rest = topics.filter((tp) => !used.has(tp.topic));
    if (rest.length) out.push({ title: 'נושאים נוספים', items: rest });
    return out.filter((g) => g.items.length);
  }, [topics]);

  const max = Math.max(1, ...topics.map((tp) => tp.count));
  const ordered = groups.flatMap((g) => g.items);
  const [active, setActive] = useState(ordered[0]?.topic ?? '');
  const [swap, setSwap] = useState(false);
  const [q, setQ] = useState('');
  const [seen, setSeen] = useState<Record<number, boolean>>({});
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(Object.fromEntries(groups.map((_, i) => [i, true])));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.i);
            setSeen((s) => ({ ...s, [i]: true }));
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [groups]);

  const pick = (key: string) => {
    if (key === active) return;
    setSwap(true);
    window.setTimeout(() => {
      setActive(key);
      setSwap(false);
    }, 140);
  };

  const query = q.trim().toLowerCase();
  const match = (tp: Topic) => !query || tp.titleHe.toLowerCase().includes(query) || tp.descriptionHe.toLowerCase().includes(query);
  const anyMatch = ordered.some(match);
  const cur = ordered.find((tp) => tp.topic === active) ?? ordered[0];
  const curGroup = groups.find((g) => g.items.some((i) => i.topic === cur?.topic));
  let n = 0;

  return (
    <div className={t('tn73')}>
      <div className={t('ls')}>
        <div className={t('sr73')}>
          <label htmlFor="fq-topic-search" className={t('vh73')}>
            חיפוש נושא
          </label>
          <input
            id="fq-topic-search"
            type="search"
            placeholder="חפשו נושא, למשל: מחירים"
            autoComplete="off"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          {!anyMatch ? <span className={t('nr')}>לא נמצא נושא. נסו מילה אחרת.</span> : null}
        </div>

        {groups.map((g, gi) => {
          const visible = g.items.filter(match);
          const sum = g.items.reduce((a, i) => a + i.count, 0);
          return (
            <div
              key={g.title}
              ref={(el) => {
                refs.current[gi] = el;
              }}
              data-i={gi}
              className={t(seen[gi] ? 'tg73 in' : 'tg73')}
              hidden={!visible.length}
            >
              <div className={t('gh')}>
                <div className={t('hx3')}>{g.title}</div>
                <span>
                  {g.items.length} נושאים · {sum} שאלות
                </span>
              </div>
              {g.items.map((tp) => {
                n += 1;
                return (
                  <Link
                    key={tp.topic}
                    href={`/faq/${tp.topic}`}
                    className={t(tp.topic === cur?.topic ? 'tr73 on fqr73' : 'tr73 fqr73')}
                    hidden={!match(tp)}
                    onMouseEnter={() => pick(tp.topic)}
                    onFocus={() => pick(tp.topic)}
                  >
                    <span className={t('no')} aria-hidden="true">
                      {pad2(n)}
                    </span>
                    <span className={t('fqb73')}>
                      <h2>{tp.titleHe}</h2>
                    </span>
                    <span className={t('ct')}>
                      {tp.count}
                      <small> שאלות</small>
                    </span>
                    <span className={t('br')} aria-hidden="true">
                      <i style={{ ['--w' as string]: (tp.count / max).toFixed(3) }} />
                    </span>
                  </Link>
                );
              })}
            </div>
          );
        })}
      </div>

      {cur ? (
        <aside className={t(swap ? 'pv73 sw' : 'pv73')} aria-live="polite">
          <div className={t('in')}>
            <span className={t('lb')}>נושא נבחר</span>
            <span className={t('gp')}>{curGroup?.title}</span>
            <div className={t('tt')}>{cur.titleHe}</div>
            <div className={t('big')}>
              <b>{cur.count}</b>
              <span>
                שאלות
                <br />
                ותשובות
              </span>
            </div>
            <div className={t('sh')}>
              <span className={t('bar')}>
                <i style={{ ['--w' as string]: (cur.count / Math.max(1, total)).toFixed(3) }} />
              </span>
              <span className={t('pc')}>
                {Math.round((cur.count / Math.max(1, total)) * 100)}% מכל {total} השאלות
              </span>
            </div>
            <Link className={t('go73')} href={`/faq/${cur.topic}`} tabIndex={-1}>
              לכל השאלות בנושא <b aria-hidden="true">←</b>
            </Link>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
