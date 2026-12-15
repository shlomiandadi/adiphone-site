'use client';

import { useEffect, useRef } from 'react';
import { IMPACT_STATS, type ImpactStat } from './content';

const format = (s: ImpactStat, v: number) =>
  `${s.prefix ?? ''}${v.toLocaleString('en-US', {
    minimumFractionDigits: s.decimals ?? 0,
    maximumFractionDigits: s.decimals ?? 0,
  })}${s.suffix ?? ''}`;

export default function ImpactCounters() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver !== 'function') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-stat]'));
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1400;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          nodes.forEach((node) => {
            const s = IMPACT_STATS[Number(node.dataset.stat)];
            node.textContent = format(s, s.value * eased);
          });
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={rootRef} className="tws-section tws-impact" aria-labelledby="impact-title">
      <div className="tws-wrap">
        <p className="tws-eyebrow">THE NUMBERS</p>
        <h2 id="impact-title" className="tws-h2">מחירים שקופים, זמנים קצרים</h2>
        <dl className="tws-stats">
          {IMPACT_STATS.map((s, i) => (
            <div key={s.label} className="tws-stat tws-glass tws-spot">
              <dt className="tws-stat__label">{s.label}</dt>
              <dd className="tws-stat__value" dir="ltr">
                {/* Final value is in the server HTML; the count-up only replays it on scroll */}
                <span data-stat={i}>{format(s, s.value)}</span>
              </dd>
              <dd className="tws-stat__note">{s.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
