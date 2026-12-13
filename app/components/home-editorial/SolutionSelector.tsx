'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { SOLUTIONS } from './content';

export default function SolutionSelector() {
  const [active, setActive] = useState(SOLUTIONS[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = SOLUTIONS.findIndex((s) => s.id === active);
    // RTL: ArrowLeft moves forward, ArrowRight moves back
    const step = event.key === 'ArrowLeft' ? 1 : event.key === 'ArrowRight' ? -1 : 0;
    let next = index;
    if (step) next = (index + step + SOLUTIONS.length) % SOLUTIONS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = SOLUTIONS.length - 1;
    else return;
    event.preventDefault();
    setActive(SOLUTIONS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="solutions" className="tws-section tws-solutions" aria-labelledby="solutions-title">
      <div className="tws-wrap">
        <p className="tws-eyebrow">SOLUTION SELECTOR</p>
        <h2 id="solutions-title" className="tws-h2">מה העסק שלך צריך להשיג?</h2>
        <p className="tws-lead">בחרו מטרה וראו מה בונים, באילו כלים, ומה מודדים כדי לדעת שזה עובד.</p>

        <div className="tws-tabs" role="tablist" aria-label="מטרות עסקיות" onKeyDown={onKey}>
          {SOLUTIONS.map((s, i) => {
            const on = s.id === active;
            return (
              <button
                key={s.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`sol-tab-${s.id}`}
                aria-selected={on}
                aria-controls={`sol-panel-${s.id}`}
                tabIndex={on ? 0 : -1}
                className={`tws-tab${on ? ' is-on' : ''}`}
                onClick={() => setActive(s.id)}
              >
                <span className="tws-tab__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                {s.tab}
              </button>
            );
          })}
        </div>

        {SOLUTIONS.map((s) => (
          <div
            key={s.id}
            role="tabpanel"
            id={`sol-panel-${s.id}`}
            aria-labelledby={`sol-tab-${s.id}`}
            hidden={s.id !== active}
            className="tws-panel tws-glass tws-spot"
          >
            <div className="tws-panel__main">
              <p className="tws-eyebrow tws-eyebrow--dim">{s.eyebrow}</p>
              <h3 className="tws-panel__title">{s.headline}</h3>
              <h4 className="tws-panel__label">מה מקבלים</h4>
              <ul className="tws-checklist">
                {s.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <div className="tws-panel__links">
                {s.links.map((l) => (
                  <Link key={l.href} href={l.href} prefetch={false} className="tws-textlink">
                    {l.label}
                    <span aria-hidden="true"> ←</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="tws-panel__side">
              <div>
                <h4 className="tws-panel__label">כלים וטכנולוגיה</h4>
                <ul className="tws-chips">
                  {s.stack.map((t) => (
                    <li key={t} dir="auto">{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="tws-panel__label">מה מודדים</h4>
                <ul className="tws-kpis">
                  {s.kpis.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
              <p className="tws-panel__price">
                <span>{s.priceName}</span>
                <strong>{s.priceLabel}</strong>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
