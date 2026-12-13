'use client';

import { useEffect } from 'react';

/**
 * Pointer-only polish for the editorial homepage: a soft cursor glow, magnetic CTAs
 * and a spotlight that follows the cursor across glass cards. Starts after idle so it
 * never competes with LCP; skipped on touch devices and for reduced motion.
 */
export default function EditorialEffects() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    let cleanup = () => {};
    const start = () => {
      const root = document.querySelector<HTMLElement>('.tws-home');
      if (!root) return;

      const glow = document.createElement('div');
      glow.className = 'tws-cursor-glow';
      glow.setAttribute('aria-hidden', 'true');
      document.body.appendChild(glow);

      let gx = innerWidth / 2;
      let gy = innerHeight / 3;
      let tx = gx;
      let ty = gy;
      let raf = 0;
      const loop = () => {
        gx += (tx - gx) * 0.14;
        gy += (ty - gy) * 0.14;
        glow.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0)`;
        raf = Math.abs(tx - gx) + Math.abs(ty - gy) > 0.3 ? requestAnimationFrame(loop) : 0;
      };

      const onMove = (e: PointerEvent) => {
        tx = e.clientX;
        ty = e.clientY;
        glow.classList.add('is-on');
        if (!raf) raf = requestAnimationFrame(loop);

        const card = (e.target as Element | null)?.closest?.<HTMLElement>('.tws-spot');
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
        }
      };
      const onLeaveDoc = () => glow.classList.remove('is-on');

      const magnets = Array.from(
        root.querySelectorAll<HTMLElement>('[data-magnetic], .h3d-stage [data-cta-location="hero"]')
      );
      const offs = magnets.map((el) => {
        el.classList.add('tws-magnet');
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          el.style.transform = `translate3d(${(dx * 0.22).toFixed(1)}px, ${(dy * 0.3).toFixed(1)}px, 0)`;
        };
        const leave = () => {
          el.style.transform = '';
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        return () => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
          el.style.transform = '';
          el.classList.remove('tws-magnet');
        };
      });

      addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeaveDoc);
      cleanup = () => {
        cancelAnimationFrame(raf);
        removeEventListener('pointermove', onMove);
        document.documentElement.removeEventListener('pointerleave', onLeaveDoc);
        offs.forEach((off) => off());
        glow.remove();
      };
    };

    const hasIdle = typeof window.requestIdleCallback === 'function';
    const idle = hasIdle
      ? window.requestIdleCallback(start, { timeout: 2000 })
      : window.setTimeout(start, 400);
    return () => {
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cleanup();
    };
  }, []);

  return null;
}
