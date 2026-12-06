'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { PortfolioDemo } from '../../lib/portfolioDemos';

export default function PortfolioDemoPlayer({ demo }: { demo: PortfolioDemo }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [nearViewport, setNearViewport] = useState(false);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) setNearViewport(true);
        setInView(entry.isIntersecting && entry.intersectionRatio >= 0.35);
      },
      { rootMargin: '200px 0px', threshold: [0, 0.35, 0.6, 1] }
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion || !inView) {
      video.pause();
      return;
    }
    const playAttempt = video.play();
    if (playAttempt) playAttempt.catch(() => {});
  }, [inView, reducedMotion, nearViewport]);

  const onToggle = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      const playAttempt = video.play();
      if (playAttempt) playAttempt.catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  const showPoster = !playing;
  const showPlayControl = reducedMotion;

  return (
    <div
      ref={frameRef}
      className="relative overflow-hidden bg-gray-100"
      style={{ aspectRatio: `${demo.width} / ${demo.height}` }}
    >
      {nearViewport ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          playsInline
          loop
          preload="none"
          width={demo.width}
          height={demo.height}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label={`סרטון הדגמה: ${demo.business}`}
        >
          <source src={demo.webm} type="video/webm" />
          <source src={demo.mp4} type="video/mp4" />
        </video>
      ) : null}

      {showPoster ? (
        <Image
          src={demo.poster}
          alt=""
          width={640}
          height={360}
          sizes="(max-width: 640px) 100vw, 640px"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      ) : null}

      {showPlayControl ? (
        <button
          type="button"
          onClick={onToggle}
          className="absolute inset-0 z-[1] flex items-center justify-center bg-gray-900/0 transition hover:bg-gray-900/10"
          aria-label={playing ? 'השהה הדגמה' : 'נגן הדגמה'}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg">
            {playing ? (
              <span className="flex h-4 w-4 gap-1" aria-hidden>
                <span className="h-4 w-1.5 rounded-sm bg-blue-600" />
                <span className="h-4 w-1.5 rounded-sm bg-blue-600" />
              </span>
            ) : (
              <span
                className="ml-[-2px] h-0 w-0 border-y-[8px] border-y-transparent border-r-0 border-l-[14px] border-l-blue-600"
                aria-hidden
              />
            )}
          </span>
        </button>
      ) : null}
    </div>
  );
}
