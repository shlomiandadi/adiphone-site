'use client';

import { useCallback, useState, type ComponentType } from 'react';
import {
  DEMO_CATEGORY_FILTERS,
  portfolioDemoLazyPoster,
  type PortfolioDemo,
  type PortfolioDemoCategory,
} from '../../lib/portfolioDemos';

type PlayerProps = { demo: PortfolioDemo };

export default function PortfolioDemoGridIsland({
  demos,
  enableFilter = true,
  columns = 3,
}: {
  demos: PortfolioDemo[];
  enableFilter?: boolean;
  columns?: 3 | 4;
}) {
  const [filter, setFilter] = useState<'all' | PortfolioDemoCategory>('all');
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [Player, setPlayer] = useState<ComponentType<PlayerProps> | null>(null);

  const filters = DEMO_CATEGORY_FILTERS.filter(
    (item) => item.id === 'all' || demos.some((demo) => demo.category === item.id)
  );
  const visible = filter === 'all' ? demos : demos.filter((demo) => demo.category === filter);

  const play = useCallback((slug: string) => {
    setActiveSlug(slug);
    if (!Player) {
      void import('./PortfolioDemoPlayer').then((mod) => {
        setPlayer(() => mod.default);
      });
    }
  }, [Player]);

  const gridClass =
    columns === 4
      ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="pb-20 md:pb-0">
      {enableFilter ? (
        <div className="mb-6 flex flex-wrap justify-center gap-2" role="group" aria-label="סינון דמואים לפי סוג">
          {filters.map((item) => {
            const selected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={
                  selected
                    ? 'rounded-full bg-blue-600 px-3 py-1.5 text-sm font-medium text-white'
                    : 'rounded-full bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-100'
                }
                aria-pressed={selected}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className={gridClass}>
        {visible.map((demo) => {
          const isPlaying = activeSlug === demo.slug && Player;
          return (
            <article
              key={demo.slug}
              className="flex flex-col overflow-hidden rounded-lg bg-white shadow-lg"
            >
              <div className="overflow-hidden border-b border-gray-200 bg-gray-100">
                <div className="flex items-center gap-1.5 px-3 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-300" aria-hidden />
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-300" aria-hidden />
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-300" aria-hidden />
                  <span className="mr-auto max-w-[70%] truncate rounded bg-white px-2 py-0.5 text-[11px] text-gray-400">
                    {new URL(demo.liveUrl).host}
                  </span>
                </div>
                <div
                  className="relative overflow-hidden bg-gray-100"
                  style={{ aspectRatio: `${demo.width} / ${demo.height}` }}
                >
                  {isPlaying && Player ? (
                    <Player key={demo.slug} demo={demo} />
                  ) : (
                    <>
                      <img
                        src={portfolioDemoLazyPoster(demo.poster)}
                        alt=""
                        width={640}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => play(demo.slug)}
                        className="absolute inset-0 flex items-center justify-center bg-black/20 text-white transition-colors hover:bg-black/30"
                        aria-label={`צפו בדמו: ${demo.business}`}
                      >
                        <span className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold shadow">
                          צפו בדמו
                        </span>
                      </button>
                    </>
                  )}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-gray-900">{demo.business}</h3>
                  <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                    {demo.industry}
                  </span>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                    {demo.typeBadge}
                  </span>
                </div>
                <p className="mb-4 text-sm text-gray-600">{demo.description}</p>
                <a
                  href={demo.liveUrl}
                  target="_blank"
                  rel="nofollow noopener"
                  className="mt-auto inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  לאתר הדמו
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
