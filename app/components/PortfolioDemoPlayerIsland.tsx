'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import { portfolioDemoLazyPoster, type PortfolioDemo } from '../../lib/portfolioDemos';

type PlayerProps = { demo: PortfolioDemo };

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
        src={portfolioDemoLazyPoster(demo.poster)}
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
