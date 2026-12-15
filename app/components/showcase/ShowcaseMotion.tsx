'use client';

import { useEffect } from 'react';

/**
 * Homepage motion layer. One requestAnimationFrame loop driven by scroll / pointer / resize,
 * IntersectionObserver for one-shot reveals. Only transform and opacity are written.
 * Runs only when the boot script enabled `sc-js` (JS on, IntersectionObserver, no reduced motion).
 */
const FOLD: Record<string, { axis: 'X' | 'Y'; deg: number; origin: string }> = {
  row: { axis: 'X', deg: 62, origin: '50% 0' },
  step: { axis: 'Y', deg: -48, origin: '100% 50%' },
  rtop: { axis: 'X', deg: 52, origin: '50% 100%' },
  talk: { axis: 'X', deg: 70, origin: '50% 100%' },
};

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export default function ShowcaseMotion() {
  useEffect(() => {
    const d = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      d.classList.remove('sc-js', 'sc-bar-wait');
      return;
    }
    // client-side navigation into the homepage does not run the inline boot script
    d.classList.add('sc-js');

    const $ = <T extends HTMLElement = HTMLElement>(sel: string) => document.querySelector<T>(sel);
    const desktopMq = window.matchMedia('(min-width: 1100px)');
    const fine = window.matchMedia('(pointer: fine)').matches;
    let desktop = desktopMq.matches;

    const hero = $('#hero');
    const wall = $('[data-hero-wall]');
    const stage = $('[data-hero-stage]');
    const txt = $('[data-hero-text]');
    const reveal = $('[data-hero-reveal]');
    const rc = $('[data-hero-rc]');
    const light = $('[data-hero-light]');
    const spot = $('[data-hero-spot]');
    const cases = $('[data-cases]');
    const track = $('[data-track]');
    const pbar = $('[data-prog-bar]');
    const pcount = $('[data-prog-count]');
    const plabel = $('[data-prog-label]');
    const rev = $('[data-rev]');
    const disc = $('[data-rev-disc]');
    const rowsWrap = $('[data-rev-rows]');
    const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-rev-row]'));
    const sbar = $('[data-sbar]');
    const mediaFrames = Array.from(document.querySelectorAll<HTMLElement>('[data-media] .sc-frame'));
    const caseCards = track ? (Array.from(track.children) as HTMLElement[]) : [];
    const n = caseCards.length;
    const folds = Array.from(document.querySelectorAll<HTMLElement>('[data-fold]'))
      .map((el) => {
        const cfg = FOLD[el.dataset.fold || ''];
        if (!cfg) return null;
        el.style.transformOrigin = cfg.origin;
        return { el, ...cfg };
      })
      .filter(Boolean) as { el: HTMLElement; axis: 'X' | 'Y'; deg: number; origin: string }[];

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let heroP = 0;
    let queued = false;
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof WindowEventMap>(t: K, fn: (e: WindowEventMap[K]) => void, target: Window | HTMLElement = window) => {
      target.addEventListener(t, fn as EventListener, { passive: true });
      cleanups.push(() => target.removeEventListener(t, fn as EventListener));
    };

    function layout() {
      if (!cases || !track) return;
      if (desktop) {
        const extra = Math.max(0, track.scrollWidth - window.innerWidth);
        cases.style.height = `${extra + window.innerHeight * 1.15}px`;
      } else {
        cases.style.height = '';
        track.style.transform = '';
      }
    }

    function frame() {
      queued = false;
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      // hero: wall tilts with the pointer, then zooms into the first project
      if (hero && desktop) {
        const r = hero.getBoundingClientRect();
        const p = clamp(-r.top / Math.max(1, r.height - vh));
        heroP = p;
        if (txt) {
          txt.style.transform = `translate3d(0,${(-p * 220).toFixed(1)}px,0)`;
          txt.style.opacity = String(1 - clamp(p * 2.2));
        }
        if (wall) {
          const ry = -26 + mx * 6 + p * 26;
          const rx = 24 - my * 5 - p * 24;
          wall.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${(-10 + p * 10).toFixed(2)}deg) scale(${(1 + p * 0.9).toFixed(3)})`;
          wall.style.opacity = String(1 - clamp((p - 0.35) * 2.4));
        }
        if (reveal) {
          const q = ease(clamp((p - 0.22) / 0.6));
          reveal.style.opacity = String(clamp((p - 0.18) * 6));
          reveal.style.transform = `scale(${(0.28 + 0.72 * q).toFixed(4)})`;
          if (rc) rc.style.opacity = String(clamp((p - 0.78) * 6));
        }
        if (light) light.style.transform = `translate3d(${(mx * 80).toFixed(1)}px,${(my * 60).toFixed(1)}px,0)`;
      } else if (hero) {
        // phones: finger / device tilt moves the light and the wall a little
        if (stage) stage.style.transform = `translate3d(${(tx * 26).toFixed(1)}px,${(ty * 22).toFixed(1)}px,0)`;
        if (light) light.style.transform = `translate3d(${(tx * 90).toFixed(1)}px,${(ty * 70).toFixed(1)}px,0)`;
      }

      // projects: pinned horizontal gallery (desktop); swipe progress (mobile)
      if (cases && track && n > 0) {
        let p = 0;
        if (desktop) {
          const r = cases.getBoundingClientRect();
          p = clamp(-r.top / Math.max(1, r.height - vh));
          const dist = Math.max(0, track.scrollWidth - vw);
          track.style.transform = `translate3d(${(p * dist).toFixed(1)}px,0,0)`;
          for (const fr of mediaFrames) {
            const b = fr.getBoundingClientRect();
            const o = Math.max(-1, Math.min(1, (b.left + b.width / 2 - vw / 2) / vw));
            fr.style.transform = `perspective(1400px) rotateY(${(o * -34).toFixed(2)}deg) scale(${(1 - Math.abs(o) * 0.08).toFixed(3)})`;
          }
        } else {
          const w = track.scrollWidth - track.clientWidth;
          p = w > 0 ? clamp(Math.abs(track.scrollLeft) / w) : 0;
          for (const c of caseCards) {
            const b = c.getBoundingClientRect();
            const o = Math.max(-1, Math.min(1, (b.left + b.width / 2 - vw / 2) / b.width));
            c.style.transform = `perspective(900px) rotateY(${(o * -30).toFixed(2)}deg) scale(${(1 - Math.abs(o) * 0.08).toFixed(3)})`;
          }
        }
        if (pbar) pbar.style.transform = `scaleX(${desktop ? p : 0.2 + 0.8 * p})`;
        if (pcount) {
          const i = desktop ? Math.min(n, Math.floor(p * n) + 1) : Math.min(n, Math.round(p * (n - 1)) + 1);
          pcount.textContent = `${String(i).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
        }
      }

      // reviews: a white disc grows over the dark page; rows slide with the scroll and bend on a cylinder
      if (rev && disc) {
        const r = rev.getBoundingClientRect();
        const p = clamp((vh - r.top) / (vh * 0.95));
        disc.style.transform = `scale(${(0.04 + 0.96 * ease(p)).toFixed(4)})`;
        rev.classList.toggle('is-full', p >= 1);
      }
      if (rowsWrap && desktop && rows.length) {
        const r = rowsWrap.getBoundingClientRect();
        if (r.bottom > -200 && r.top < vh + 200) {
          const p = clamp((vh - r.top) / (vh + r.height));
          rows.forEach((row, i) => {
            const span = row.scrollWidth / 2;
            const x = i % 2 === 0 ? p * span * 0.6 : (1 - p) * span * 0.6;
            row.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
            for (const card of Array.from(row.children) as HTMLElement[]) {
              const b = card.getBoundingClientRect();
              if (b.right < -200 || b.left > vw + 200) continue;
              const o = Math.max(-1.2, Math.min(1.2, (b.left + b.width / 2 - vw / 2) / (vw / 2)));
              card.style.transform = `rotateY(${(o * -34).toFixed(2)}deg) translateZ(${(-Math.abs(o) * 70).toFixed(1)}px)`;
            }
          });
        }
      }

      // sections fold up into place as they enter
      for (const f of folds) {
        const r = f.el.getBoundingClientRect();
        if (r.top > vh + 50 || r.bottom < -vh) continue;
        const e = ease(clamp((vh - r.top) / (vh * 0.6)));
        f.el.style.transform = e >= 1 ? '' : `perspective(1100px) rotate${f.axis}(${(f.deg * (1 - e)).toFixed(2)}deg)`;
        f.el.style.opacity = e >= 1 ? '' : (0.25 + 0.75 * e).toFixed(3);
      }

      if (sbar) {
        const max = document.documentElement.scrollHeight - vh;
        sbar.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY / max) : 0})`;
      }
    }

    const req = () => {
      if (!queued) {
        queued = true;
        window.requestAnimationFrame(frame);
      }
    };

    on('scroll', req);
    on('resize', () => {
      desktop = desktopMq.matches;
      layout();
      req();
    });
    if (track) on('scroll', req, track);
    if (document.readyState === 'complete') layout();
    else on('load', () => { layout(); req(); });
    layout();
    frame();

    // pointer (desktop): wall tilt, light, soft spot, 3D tilt on project previews
    if (fine) {
      on('mousemove', (e) => {
        mx = e.clientX / window.innerWidth - 0.5;
        my = e.clientY / window.innerHeight - 0.5;
        if (spot && heroP < 0.3) spot.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
        req();
      });
      document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
        const move = (e: MouseEvent) => {
          const b = el.getBoundingClientRect();
          const px = (e.clientX - b.left) / b.width - 0.5;
          const py = (e.clientY - b.top) / b.height - 0.5;
          el.style.transform = `perspective(1200px) rotateY(${(px * 10).toFixed(2)}deg) rotateX(${(-py * 8).toFixed(2)}deg)`;
        };
        const leave = () => { el.style.transform = ''; };
        el.addEventListener('mousemove', move);
        el.addEventListener('mouseleave', leave);
        cleanups.push(() => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave); });
      });
    }

    // phones: light follows the finger; tilting the phone shifts the wall (no permission prompt is ever requested)
    if (hero && !desktop) {
      const touch = (e: TouchEvent | PointerEvent) => {
        const t = 'touches' in e ? e.touches[0] : e;
        if (!t) return;
        const b = hero.getBoundingClientRect();
        if (t.clientY > b.bottom) return;
        if (spot) {
          spot.classList.add('is-live');
          spot.style.transform = `translate3d(${t.clientX}px,${t.clientY - b.top}px,0)`;
        }
        tx = t.clientX / window.innerWidth - 0.5;
        ty = (t.clientY - b.top) / b.height - 0.5;
        req();
      };
      on('touchstart', touch as (e: Event) => void, hero);
      on('touchmove', touch as (e: Event) => void, hero);
      on('deviceorientation', (e: DeviceOrientationEvent) => {
        if (e.gamma == null || e.beta == null) return;
        tx = Math.max(-1, Math.min(1, e.gamma / 30)) * 0.5;
        ty = Math.max(-1, Math.min(1, (e.beta - 45) / 30)) * 0.5;
        req();
      });
      if (plabel) plabel.textContent = 'החליקו';
    }

    // one-shot reveals
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.18 },
    );
    document.querySelectorAll('[data-split],[data-media],[data-steps],.sc-rv').forEach((el) => io.observe(el));

    // phones: the service row in the middle of the screen lights up
    let spy: IntersectionObserver | null = null;
    if (!desktop) {
      const srvRows = Array.from(document.querySelectorAll<HTMLElement>('[data-srv-row]'));
      spy = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) srvRows.forEach((r) => r.classList.toggle('is-on', r === e.target));
          }
        },
        { rootMargin: '-45% 0px -45% 0px' },
      );
      srvRows.forEach((r) => spy!.observe(r));
    }

    // phones: the thumb bar slides in once the hero buttons are off screen
    const cta = $('[data-hero-cta]');
    let barIo: IntersectionObserver | null = null;
    if (cta) {
      barIo = new IntersectionObserver((entries) => {
        for (const e of entries) d.classList.toggle('sc-bar-wait', e.isIntersecting || e.boundingClientRect.top > 0);
      });
      barIo.observe(cta);
    } else {
      d.classList.remove('sc-bar-wait');
    }

    return () => {
      cleanups.forEach((fn) => fn());
      io.disconnect();
      spy?.disconnect();
      barIo?.disconnect();
      d.classList.remove('sc-bar-wait');
      if (cases) cases.style.height = '';
    };
  }, []);

  return <div className="sc-sbar" data-sbar aria-hidden="true" />;
}
