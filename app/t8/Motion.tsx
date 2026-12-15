'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { q } from './cx';

/**
 * Motion for the 8.1 design (ported from the prototype's motion.js + motion7.js).
 * One scroll loop per page, IntersectionObserver reveals, transform/opacity only.
 * Runs again on every client navigation; everything is torn down on leave.
 * With prefers-reduced-motion (or no JS) nothing hides: `t8-js` is never set.
 */
const C = (name: string) => `t8-${name}`;
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

function run(signal: AbortSignal): () => void {
  const d = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = innerWidth < 1200;
  const fine = matchMedia('(pointer: fine)').matches && !mobile;
  const $ = (id: string) => document.getElementById(id);
  const all = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
    Array.from(root.querySelectorAll<T & Element>(q(sel))) as unknown as T[];
  const one = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
    root.querySelector(q(sel)) as T | null;
  const on = (el: EventTarget, ev: string, fn: (e: any) => void, opts: AddEventListenerOptions = {}) =>
    el.addEventListener(ev, fn, { ...opts, signal });
  const cleanups: (() => void)[] = [];
  const io = (cb: IntersectionObserverCallback, o?: IntersectionObserverInit) => {
    const obs = new IntersectionObserver(cb, o);
    cleanups.push(() => obs.disconnect());
    return obs;
  };
  const home = Boolean($('t8-hero'));

  // endless decorative animations rest while their section is off screen (smooth scrolling on phones)
  {
    const zones = all('main > section, main > div > section, .t8-hz, .t8-zs, .t8-hero, footer');
    const rest = io(
      (entries) => entries.forEach((e) => (e.target as HTMLElement).classList.toggle(C('off'), !e.isIntersecting)),
      { rootMargin: '200px 0px' }
    );
    zones.forEach((z) => rest.observe(z));
  }

  // reading progress + thumb bar on inner pages
  const sbar = $('t8-sbar');
  const tpb = one<HTMLElement>('.toc6 .pb i');
  const rp = one<HTMLElement>('.rp8 i');
  const prog = () => {
    const h = d.scrollHeight - innerHeight;
    const p = h > 0 ? clamp(scrollY / h) : 0;
    if (sbar) sbar.style.transform = `scaleX(${p})`;
    if (rp && !reduce) rp.style.transform = `scaleX(${p})`;
    if (tpb) tpb.style.width = `${(p * 100).toFixed(1)}%`;
    if (!home) d.classList.toggle(C('bar-on'), scrollY > 420);
  };
  on(window, 'scroll', () => requestAnimationFrame(prog), { passive: true });
  prog();

  // table of contents follows what you read
  const toc = all<HTMLAnchorElement>('.toc6 a[href^="#"]');
  if (toc.length) {
    const map: Record<string, HTMLAnchorElement> = {};
    toc.forEach((a) => (map[decodeURIComponent(a.getAttribute('href')!.slice(1))] = a));
    const spy = io(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting && map[e.target.id]) {
            toc.forEach((a) => a.classList.remove(C('on')));
            map[e.target.id].classList.add(C('on'));
          }
        }),
      { rootMargin: '-15% 0px -70% 0px' }
    );
    Object.keys(map).forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  // tabs (works without motion too)
  all('[data-tb7]').forEach((tb) => {
    const ts = all<HTMLButtonElement>('.t', tb);
    const ps = all('.p', tb);
    let cur = 0;
    let timer = 0;
    let hold = false;
    let inview = true;
    const dur = 6000;
    tb.style.setProperty('--tb7d', `${dur / 1000}s`);
    const loop = () => {
      clearTimeout(timer);
      if (!reduce && !hold) timer = window.setTimeout(() => (inview ? show(cur + 1) : loop()), dur);
    };
    const show = (i: number, focus?: boolean) => {
      cur = (i + ts.length) % ts.length;
      ts.forEach((t, k) => {
        const o = k === cur;
        t.classList.toggle(C('on'), o);
        t.setAttribute('aria-selected', String(o));
        t.tabIndex = o ? 0 : -1;
      });
      ps.forEach((p, k) => p.classList.toggle(C('on'), k === cur));
      if (focus) ts[cur].focus();
      loop();
    };
    io((es) => (inview = es[0].isIntersecting)).observe(tb);
    ts.forEach((t, k) => {
      on(t, 'click', () => show(k));
      if (fine) on(t, 'mouseenter', () => k !== cur && show(k));
      on(t, 'keydown', (e: KeyboardEvent) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
          e.preventDefault();
          show(cur + 1, true);
        }
        if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
          e.preventDefault();
          show(cur - 1, true);
        }
      });
    });
    const setHold = (v: boolean) => {
      hold = v;
      tb.classList.toggle(C('hold'), v);
      if (!v) loop();
      else clearTimeout(timer);
    };
    on(tb, 'mouseenter', () => setHold(true));
    on(tb, 'mouseleave', () => setHold(false));
    on(tb, 'focusin', () => setHold(true));
    on(tb, 'focusout', () => setHold(false));
    show(0);
    cleanups.push(() => clearTimeout(timer));
  });

  // one quote at a time, with names as tabs and a pause button
  all('[data-qt7]').forEach((qt) => {
    const qs = all('.q', qt);
    const ns = all<HTMLButtonElement>('.n', qt);
    let cur = 0;
    let timer = 0;
    let hold = false;
    let paused = false;
    const show = (i: number) => {
      cur = (i + qs.length) % qs.length;
      qs.forEach((x, k) => x.classList.toggle(C('on'), k === cur));
      ns.forEach((n, k) => {
        n.classList.toggle(C('on'), k === cur);
        n.setAttribute('aria-pressed', String(k === cur));
      });
      clearTimeout(timer);
      if (!reduce && !hold && !paused) timer = window.setTimeout(() => show(cur + 1), 7000);
    };
    ns.forEach((n, k) => on(n, 'click', () => show(k)));
    const holdOn = () => {
      hold = true;
      qt.classList.add(C('hold'));
      clearTimeout(timer);
    };
    const holdOff = () => {
      hold = false;
      qt.classList.remove(C('hold'));
      show(cur);
    };
    on(qt, 'mouseenter', holdOn);
    on(qt, 'mouseleave', holdOff);
    on(qt, 'focusin', holdOn);
    on(qt, 'focusout', (e: FocusEvent) => !qt.contains(e.relatedTarget as Node) && holdOff());
    const pb = one<HTMLButtonElement>('.ps8', qt);
    if (pb) {
      if (reduce) pb.hidden = true;
      on(pb, 'click', () => {
        paused = !paused;
        pb.setAttribute('aria-pressed', String(paused));
        pb.classList.toggle(C('pz'), paused);
        show(cur);
      });
    }
    show(0);
    cleanups.push(() => clearTimeout(timer));
  });

  // home: big rotating review
  const bigq = $('t8-bigq');
  if (bigq) {
    const qs = all('.bq', bigq);
    const dots = all('.qdots i', bigq);
    let qi = 0;
    let timer = 0;
    const show = (k: number) => {
      qs[qi].classList.remove(C('on'));
      dots[qi]?.classList.remove(C('on'));
      qi = k;
      const b = qs[qi].querySelector('blockquote');
      b?.classList.remove(C('in'));
      qs[qi].classList.add(C('on'));
      dots[qi]?.classList.add(C('on'));
      void (b as HTMLElement | null)?.offsetWidth;
      b?.classList.add(C('in'));
    };
    if (!reduce && qs.length > 1) {
      io(
        (es) =>
          es.forEach((e) => {
            clearInterval(timer);
            if (e.isIntersecting) timer = window.setInterval(() => show((qi + 1) % qs.length), 5500);
          }),
        { threshold: 0.3 }
      ).observe(bigq);
    }
    cleanups.push(() => clearInterval(timer));
  }

  // FAQ topic navigator: preview pane + search
  const tn = one('.tn73');
  if (tn) {
    const pv = one('.pv73', tn);
    const rows = all<HTMLElement>('.tr73', tn);
    let total = 0;
    rows.forEach((r) => (total += +(r.dataset.n || 0)));
    let curRow: HTMLElement | null = rows[0] || null;
    const show = (r: HTMLElement) => {
      rows.forEach((x) => x.classList.toggle(C('on'), x === r));
      if (!pv) return;
      pv.classList.add(C('sw'));
      window.setTimeout(() => {
        const set = (sel: string, v: string) => {
          const el = one(sel, pv);
          if (el) el.textContent = v;
        };
        set('.tt', r.dataset.t || '');
        set('.gp', r.dataset.g || '');
        set('.nn', r.dataset.n || '');
        one<HTMLElement>('.bar i', pv)?.style.setProperty('--w', (+(r.dataset.n || 0) / total).toFixed(3));
        set('.pc', `${Math.round((+(r.dataset.n || 0) / total) * 100)}% מכל ${total} השאלות`);
        const go = one<HTMLAnchorElement>('.go', pv);
        if (go && r.getAttribute('href')) go.href = r.getAttribute('href')!;
        pv.classList.remove(C('sw'));
      }, 160);
    };
    rows.forEach((r) => {
      on(r, 'mouseenter', () => r !== curRow && show((curRow = r)));
      on(r, 'focus', () => r !== curRow && show((curRow = r)));
    });
    const qin = $('t8-tq73') as HTMLInputElement | null;
    const nr = one<HTMLElement>('.sr73 .nr', tn);
    if (qin)
      on(qin, 'input', () => {
        const v = qin.value.trim().toLowerCase();
        let any = false;
        all<HTMLElement>('.tg73', tn).forEach((g) => {
          let vis = 0;
          all<HTMLElement>('.tr73', g).forEach((r) => {
            const m = !v || (r.dataset.t || '').toLowerCase().includes(v);
            r.hidden = !m;
            if (m) vis++;
          });
          g.hidden = !vis;
          if (vis) any = true;
        });
        if (nr) nr.hidden = any;
      });
  }

  if (reduce || !('IntersectionObserver' in window)) {
    d.classList.remove(C('js'));
    return () => cleanups.forEach((f) => f());
  }
  d.classList.add(C('js'));

  // reveal on enter (threshold 0: tall blocks on phones must still reveal)
  const rev = io(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add(C('in'));
          rev.unobserve(e.target);
        }
      }),
    { threshold: 0, rootMargin: '0px 0px -8% 0px' }
  );
  const REV = '.split,.rv,.media,.rz,[data-st],.bars,.bento .c6,.pm7,.pp7,.ru7,.nm7,.pb7,.rl7r,.tg73';
  all(REV).forEach((el) => rev.observe(el));
  // blocks rendered later (client data, suspense) get watched too, so nothing stays hidden
  const revSel = q(REV);
  const mo = new MutationObserver((ms) => {
    ms.forEach((m) =>
      m.addedNodes.forEach((n) => {
        if (!(n instanceof Element)) return;
        if (n.matches(revSel) && !n.classList.contains(C('in'))) rev.observe(n);
        n.querySelectorAll(revSel).forEach((el) => {
          if (!el.classList.contains(C('in'))) rev.observe(el);
        });
      })
    );
  });
  const mainEl = document.getElementById('main-content');
  if (mainEl) {
    mo.observe(mainEl, { childList: true, subtree: true });
    cleanups.push(() => mo.disconnect());
  }

  // statement + lit words: words light up as the block crosses the screen
  const lus = all('.lu,.sw');
  // pinned projects gallery + hero wall (home)
  const hero = $('t8-hero');
  const wall = $('t8-wall');
  const txt = $('t8-htxt');
  const rvl = $('t8-rvl');
  const lt = $('t8-lt');
  const cases = $('t8-cases');
  const track = $('t8-track');
  const pbar = $('t8-pbar');
  const cnt = $('t8-cnt');
  const rc = rvl ? one<HTMLElement>('.rc', rvl) : null;
  const revs = $('t8-rev');
  const disc = $('t8-disc');
  const n = track ? track.children.length : 0;
  const steps = all('.s6w');
  const xpl = one('.xpl');
  const stage = one<HTMLElement>('.hz .stg,.ahz .stg');
  let mx = 0;
  let my = 0;
  let heroP = 0;
  let ticking = false;

  const layout = () => {
    if (mobile || !cases || !track) return;
    const extra = track.scrollWidth - innerWidth;
    cases.style.height = `${extra * 0.5 + innerHeight}px`;
  };

  // blocks marked data-f fold into place (desktop only)
  const folds: [HTMLElement, string, number][] = [];
  if (!mobile) {
    all('[data-f]').forEach((el) => {
      const [ax, deg] = (el.getAttribute('data-f') || 'X,30').split(',');
      const g = parseFloat(deg);
      el.style.transformOrigin = ax === 'X' ? '50% 0' : g < 0 ? '100% 50%' : '0 50%';
      folds.push([el, ax, g]);
    });
    (
      [
        ['.rtop', 'X', 58, '50% 100%'],
        ['.talk', 'X', 74, '50% 100%'],
        ['.say .sw', 'X', 32, '50% 100%'],
      ] as const
    ).forEach(([sel, ax, g, o]) =>
      all(sel).forEach((el) => {
        el.style.transformOrigin = o;
        folds.push([el, ax, g]);
      })
    );
  }

  const frame = () => {
    ticking = false;
    const vh = innerHeight;
    // read every rect first, then write (avoids forced reflow between elements)
    const R = new Map<Element, DOMRect>();
    const read = (el: Element | null | undefined) => {
      if (el && !R.has(el)) R.set(el, el.getBoundingClientRect());
    };
    if (!mobile) read(hero);
    read(revs);
    if (!mobile) read(cases);
    folds.forEach(([el]) => read(el));
    steps.forEach((el) => read(el));
    lus.forEach((el) => read(el));
    const rect = (el: Element) => R.get(el) || el.getBoundingClientRect();
    if (!mobile && hero && wall && txt) {
      const r = rect(hero);
      // hero is no longer pinned: progress runs while it scrolls out of view
      const p = clamp(-r.top / Math.max(r.height, vh));
      txt.style.transform = `translate3d(0,${-p * 220}px,0)`;
      txt.style.opacity = String(1 - clamp(p * 2.2));
      const ry = -26 + mx * 6 + p * 26;
      const rx = 24 - my * 5 - p * 24;
      wall.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${-10 + p * 10}deg) scale(${1 + p * 0.9})`;
      wall.style.opacity = String(1 - clamp((p - 0.35) * 2.4));
      const qq = ease(clamp((p - 0.22) / 0.6));
      if (rvl) rvl.style.opacity = String(clamp((p - 0.18) * 6));
      if (rvl) rvl.style.transform = `scale(${0.28 + 0.72 * qq})`;
      if (rvl) rvl.style.borderRadius = `${28 * (1 - qq)}px`;
      if (rc) rc.style.opacity = String(clamp((p - 0.78) * 6));
      heroP = p;
    }
    if (revs && disc) {
      const r = rect(revs);
      const p = clamp((vh - r.top) / (vh * 0.95));
      disc.style.transform = `scale(${0.04 + 0.96 * ease(p)})`;
      revs.classList.toggle(C('full'), p >= 1);
      revs.classList.toggle(C('lit'), p >= 0.45);
    }
    if (lt && !mobile) lt.style.transform = `translate3d(${mx * 80}px,${my * 60}px,0)`;
    if (!mobile && cases && track && pbar && cnt) {
      const r = rect(cases);
      const p = clamp(-r.top / (r.height - vh));
      const dist = track.scrollWidth - innerWidth;
      track.style.transform = `translate3d(${p * dist}px,0,0)`;
      pbar.style.transform = `scaleX(${p})`;
      const i = Math.min(n, Math.floor(p * n) + 1);
      cnt.textContent = `${String(i).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
      const frs = all('.media .fr', track);
      const boxes = frs.map((fr) => fr.getBoundingClientRect());
      frs.forEach((fr, k) => {
        const b = boxes[k];
        const o = Math.max(-1, Math.min(1, (b.left + b.width / 2 - innerWidth / 2) / innerWidth));
        fr.style.transform = `perspective(1400px) rotateY(${(o * -34).toFixed(2)}deg) scale(${(1 - Math.abs(o) * 0.08).toFixed(3)})`;
      });
    }
    for (const [el, ax, g] of folds) {
      const r = rect(el);
      if (r.top > vh + 60 || r.bottom < -vh) continue;
      const e = ease(clamp((vh - r.top) / (vh * 0.62)));
      el.style.transform = e >= 1 ? '' : `perspective(1100px) rotate${ax}(${(g * (1 - e)).toFixed(2)}deg)`;
      el.style.opacity = e >= 1 ? '' : (0.2 + 0.8 * e).toFixed(3);
    }
    steps.forEach((s) => {
      const r = rect(s);
      s.style.setProperty('--p', clamp((vh * 0.85 - r.top) / (r.height + vh * 0.3)).toFixed(3));
    });
    lus.forEach((el) => {
      const r = rect(el);
      if (r.top > vh || r.bottom < 0) return;
      const p = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.3));
      const ws = el.querySelectorAll(q('.w2'));
      const k = Math.round(p * ws.length);
      ws.forEach((w, i) => w.classList.toggle(C('on'), i < k));
    });
    if (xpl) xpl.classList.toggle(C('open'), scrollY > 60);
    if (stage && !mobile) {
      const p = clamp(scrollY / 800);
      stage.style.transform = `translateY(${(p * 120).toFixed(1)}px)`;
      stage.style.opacity = (1 - p * 0.7).toFixed(3);
    }
  };
  const req = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(frame);
    }
  };
  on(window, 'scroll', req, { passive: true });
  on(window, 'resize', () => {
    layout();
    req();
  });
  on(window, 'load', () => {
    layout();
    req();
  });
  // first measure one frame later: setup above wrote styles in this frame, so reading
  // rects now would force a synchronous layout (Lighthouse "forced reflow")
  const first = requestAnimationFrame(() => {
    frame();
    layout();
    req();
  });
  cleanups.push(() => cancelAnimationFrame(first));
  cleanups.push(() => {
    if (cases) cases.style.height = '';
  });

  // ticker leans with scroll speed
  const tick = one<HTMLElement>('.tick');
  if (tick) {
    let lastY = scrollY;
    let vel = 0;
    let lean = false;
    const settle = () => {
      vel *= 0.86;
      tick.style.transform = `skewX(${vel.toFixed(2)}deg)`;
      if (Math.abs(vel) > 0.05) requestAnimationFrame(settle);
      else {
        tick.style.transform = '';
        lean = false;
      }
    };
    on(
      window,
      'scroll',
      () => {
        const dy = scrollY - lastY;
        lastY = scrollY;
        vel = Math.max(-12, Math.min(12, vel * 0.6 + dy * 0.12));
        if (!lean) {
          lean = true;
          requestAnimationFrame(settle);
        }
      },
      { passive: true }
    );
  }

  if (mobile) {
    // home: swipe cards counter + thumb bar once the hero buttons are off screen
    if (track && pbar && cnt) {
      let st = false;
      const swipe = () => {
        st = false;
        const w = track.scrollWidth - track.clientWidth;
        const x = Math.abs(track.scrollLeft);
        const p = w > 0 ? clamp(x / w) : 0;
        pbar.style.transform = `scaleX(${0.2 + 0.8 * p})`;
        const i = Math.min(n, Math.round(p * (n - 1)) + 1);
        cnt.textContent = `${String(i).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
      };
      on(track, 'scroll', () => {
        if (!st) {
          st = true;
          requestAnimationFrame(swipe);
        }
      }, { passive: true });
      swipe();
    }
    const hcta = hero ? one('.cta', hero) : null;
    if (hcta)
      io((es) => es.forEach((e) => d.classList.toggle(C('bar-on'), !e.isIntersecting && e.boundingClientRect.top < 0))).observe(hcta);
    // hero light follows the finger
    const spot = $('t8-spot');
    const hstage = hero ? one<HTMLElement>('.stage', hero) : null;
    if (hero && spot) {
      let tx = 0;
      let ty = 0;
      let tr = false;
      const tilt = () => {
        tr = false;
        if (hstage) hstage.style.transform = `translate3d(${tx * 26}px,${ty * 22}px,0)`;
        if (lt) lt.style.transform = `translate3d(${tx * 90}px,${ty * 70}px,0)`;
      };
      const touch = (e: TouchEvent | PointerEvent) => {
        const t = 'touches' in e ? e.touches[0] : e;
        const b = hero.getBoundingClientRect();
        if (!t || t.clientY > b.bottom) return;
        spot.classList.add(C('live'));
        spot.style.transform = `translate3d(${t.clientX}px,${t.clientY - b.top}px,0)`;
        tx = t.clientX / innerWidth - 0.5;
        ty = (t.clientY - b.top) / b.height - 0.5;
        if (!tr) {
          tr = true;
          requestAnimationFrame(tilt);
        }
      };
      on(hero, 'touchstart', touch, { passive: true });
      on(hero, 'touchmove', touch, { passive: true });
      on(window, 'deviceorientation', (e: DeviceOrientationEvent) => {
        if (e.gamma == null || e.beta == null) return;
        tx = Math.max(-1, Math.min(1, e.gamma / 30)) * 0.5;
        ty = Math.max(-1, Math.min(1, (e.beta - 45) / 30)) * 0.5;
        if (!tr) {
          tr = true;
          requestAnimationFrame(tilt);
        }
      }, { passive: true });
    }
  }

  if (fine) {
    on(window, 'mousemove', (e: MouseEvent) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
      if (hero) req();
    }, { passive: true });
    const spot = $('t8-spot');
    if (spot)
      on(window, 'mousemove', (e: MouseEvent) => {
        if (heroP < 0.3) spot.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
      }, { passive: true });

    // custom cursor
    const cur = $('t8-cur');
    if (cur) {
      d.classList.add(C('has-cur'));
      let x = -100;
      let y = -100;
      let cx = -100;
      let cy = -100;
      let running = false;
      const loop = () => {
        cx += (x - cx) * 0.2;
        cy += (y - cy) * 0.2;
        cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
        if (Math.abs(x - cx) + Math.abs(y - cy) > 0.3) requestAnimationFrame(loop);
        else running = false;
      };
      on(window, 'mousemove', (e: MouseEvent) => {
        x = e.clientX;
        y = e.clientY;
        if (!running) {
          running = true;
          requestAnimationFrame(loop);
        }
      }, { passive: true });
      document.querySelectorAll<HTMLElement>('[data-cur]').forEach((el) => {
        on(el, 'mouseenter', () => {
          cur.dataset.t = el.dataset.cur;
          cur.classList.add(C('on'));
        });
        on(el, 'mouseleave', () => cur.classList.remove(C('on')));
      });
      if (revs) io((es) => es.forEach((e) => d.classList.toggle(C('lt'), e.isIntersecting)), { threshold: 0.5 }).observe(revs);
      cleanups.push(() => d.classList.remove(C('has-cur'), C('lt')));
    }

    // a label that follows the cursor over index rows
    const lab = document.createElement('div');
    lab.className = `${C('cur7')}`;
    lab.setAttribute('aria-hidden', 'true');
    document.body.appendChild(lab);
    cleanups.push(() => lab.remove());
    all<HTMLAnchorElement>('a.r7, .bg7 .b, .mg7 .m').forEach((a) => {
      on(a, 'mouseenter', () => {
        lab.textContent = a.getAttribute('data-lab') || (a.classList.contains(C('m')) ? 'לקריאה' : 'פתיחה');
        lab.classList.add(C('on'));
      });
      on(a, 'mouseleave', () => lab.classList.remove(C('on')));
      on(a, 'mousemove', (e: MouseEvent) => {
        lab.style.left = `${e.clientX + 70}px`;
        lab.style.top = `${e.clientY}px`;
      });
    });

    // light under the pointer on cards, tilt, magnetic buttons, hero object depth
    all('.c6').forEach((el) =>
      on(el, 'mousemove', (e: MouseEvent) => {
        const b = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - b.left}px`);
        el.style.setProperty('--my', `${e.clientY - b.top}px`);
      })
    );
    all('.tilt').forEach((el) => {
      on(el, 'mousemove', (e: MouseEvent) => {
        const b = el.getBoundingClientRect();
        const px = (e.clientX - b.left) / b.width - 0.5;
        const py = (e.clientY - b.top) / b.height - 0.5;
        el.style.transform = `perspective(1100px) rotateY(${(px * 10).toFixed(2)}deg) rotateX(${(-py * 8).toFixed(2)}deg)`;
      });
      on(el, 'mouseleave', () => (el.style.transform = ''));
    });
    all('.mag').forEach((el) => {
      on(el, 'mousemove', (e: MouseEvent) => {
        const b = el.getBoundingClientRect();
        el.style.transform = `translate3d(${(e.clientX - b.left - b.width / 2) * 0.3}px,${(e.clientY - b.top - b.height / 2) * 0.35}px,0)`;
      });
      on(el, 'mouseleave', () => (el.style.transform = ''));
    });
    const hz = one('.hz,.ahz');
    const layers = hz ? all('[data-d]', hz) : [];
    if (hz && layers.length)
      on(hz, 'mousemove', (e: MouseEvent) => {
        const px = e.clientX / innerWidth - 0.5;
        const py = e.clientY / innerHeight - 0.5;
        layers.forEach((l) => {
          const k = parseFloat(l.getAttribute('data-d') || '0');
          l.style.translate = `${(px * k).toFixed(1)}px ${(py * k * 0.8).toFixed(1)}px`;
        });
      });

    // floating dust in the hero, drawn only while it is on screen
    const cv = $('t8-dust') as HTMLCanvasElement | null;
    const g = cv?.getContext('2d');
    if (cv && g) {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      let W = 0;
      let H = 0;
      let live = false;
      let dead = false;
      let pts: { x: number; y: number; z: number; s: number }[] = [];
      const size = () => {
        W = cv.clientWidth;
        H = cv.clientHeight;
        cv.width = W * dpr;
        cv.height = H * dpr;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      const draw = () => {
        if (!live || dead) return;
        g.clearRect(0, 0, W, H);
        for (const p of pts) {
          p.y -= p.s * p.z;
          if (p.y < -10) {
            p.y = H + 10;
            p.x = Math.random() * W;
          }
          const x = p.x + mx * 60 * p.z;
          const y = p.y + my * 40 * p.z - heroP * 400 * p.z;
          g.globalAlpha = (0.15 + p.z * 0.45) * (1 - heroP);
          g.fillStyle = p.z > 0.75 ? '#35C6F4' : '#CFE3FF';
          g.beginPath();
          g.arc(x, y, 0.6 + p.z * 1.6, 0, 6.283);
          g.fill();
        }
        requestAnimationFrame(draw);
      };
      const start = () => {
        if (dead) return;
        size();
        pts = Array.from({ length: 70 }, () => ({
          x: Math.random() * W,
          y: Math.random() * H,
          z: 0.2 + Math.random() * 0.8,
          s: 0.15 + Math.random() * 0.35,
        }));
        io((es) =>
          es.forEach((e) => {
            const was = live;
            live = e.isIntersecting && heroP < 0.95;
            if (live && !was) requestAnimationFrame(draw);
          })
        ).observe(cv);
      };
      on(window, 'resize', size);
      const idle = (window as any).requestIdleCallback as ((f: () => void) => number) | undefined;
      if (idle) idle(start);
      else window.setTimeout(start, 600);
      cleanups.push(() => (dead = true));
    }
  }

  return () => {
    cleanups.forEach((f) => f());
  };
}

export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    const ac = new AbortController();
    let undo: (() => void) | undefined;
    // wait one frame so the new page's DOM is in place
    const id = requestAnimationFrame(() => {
      undo = run(ac.signal);
    });
    return () => {
      cancelAnimationFrame(id);
      ac.abort();
      undo?.();
      document.documentElement.classList.remove('t8-bar-on');
    };
  }, [pathname]);
  return null;
}
