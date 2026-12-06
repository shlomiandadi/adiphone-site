'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import type { PortfolioDemo } from '../../lib/portfolioDemos';

type PlayerProps = { demo: PortfolioDemo };

function lazyPosterUrl(src: string) {
  const marker = '/image/upload/';
  const index = src.indexOf(marker);
  if (index === -1) return src;
  const prefix = src.slice(0, index + marker.length);
  const segments = src
    .slice(index + marker.length)
    .split('/')
    .filter(Boolean);
  while (
    segments.length > 1 &&
    /^(f_|q_|c_|w_|h_|g_|e_|fl_|dpr_|if_|ar_|f_auto)/.test(segments[0])
  ) {
    segments.shift();
  }
  return `${prefix}f_auto/q_auto/c_limit/w_640/${segments.join('/')}`;
}

export default function PortfolioDemoPlayerIsland({ demo }: PlayerProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [Player, setPlayer] = useState<ComponentType<PlayerProps> | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        void import('./PortfolioDemoPlayer').then((mod) => {
          setPlayer(() => mod.default);
        });
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  if (Player) {
    return <Player demo={demo} />;
  }

  return (
    <div
      ref={frameRef}
      className="relative overflow-hidden bg-gray-100"
      style={{ aspectRatio: `${demo.width} / ${demo.height}` }}
    >
      <img
        src={lazyPosterUrl(demo.poster)}
        alt=""
        width={640}
        height={360}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}
