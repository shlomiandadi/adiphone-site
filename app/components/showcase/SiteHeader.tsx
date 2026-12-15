'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { NavigationItem } from '../navigation-data';
import { withRequiredHeaderMenu } from '../../../lib/cms/headerMenu';
import { whatsappHrefForPath } from '../../../lib/whatsapp';
import { PHONE_DISPLAY, PHONE_TEL, PRICING_PACKAGES } from '../../../lib/pricing';
import BrandLogo from '../BrandLogo';
import { bootHeroLogo } from '../logo3d/bootHeroLogo';

type SubItem = NonNullable<NavigationItem['submenu']>[number];

/** Mega-menu columns. Links come from the CMS menu; this only decides which column each one sits in. */
const MEGA_GROUPS: { title: string; hrefs: string[] }[] = [
  {
    title: 'קידום',
    hrefs: ['/services/seo', '/services/local-seo', '/services/aeo-geo', '/services/chatgpt-business-hub', '/services/chatgpt-ads'],
  },
  {
    title: 'בניית אתרים',
    hrefs: ['/services/web-development', '/services/landing-pages', '/services/wordpress', '/services/ecommerce', '/services/digital-business-card', '/pricing'],
  },
  {
    title: 'פרסום ומדידה',
    hrefs: ['/services/ppc', '/services/ppc/meta-ads', '/services/ppc/tiktok-ads', '/services/analytics', '/services/ui-design'],
  },
];
const OTHER_GROUP = 'מערכות ו-AI';

function groupServices(items: SubItem[]) {
  const groups = MEGA_GROUPS.map((g) => ({ title: g.title, items: [] as SubItem[] }));
  const other: SubItem[] = [];
  for (const item of items) {
    const i = MEGA_GROUPS.findIndex((g) => g.hrefs.includes(item.href));
    if (i >= 0) groups[i].items.push(item);
    else other.push(item);
  }
  return [...groups, { title: OTHER_GROUP, items: other }].filter((g) => g.items.length > 0);
}

const isServices = (item: NavigationItem) => item.href === '/services';

function Chevron() {
  return <span className="sc-cv" aria-hidden="true" />;
}

export default function SiteHeader({ items }: { items?: NavigationItem[] | null }) {
  const navItems = withRequiredHeaderMenu(items);
  const pathname = usePathname() || '/';
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const megaBtnRef = useRef<HTMLButtonElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const megaTimer = useRef(0);
  const hoverOpenedAt = useRef(0);
  const megaId = useId();
  const drawerId = useId();
  const whatsappHref = whatsappHrefForPath(pathname);
  const servicesItem = navItems.find(isServices);
  const megaGroups = groupServices(servicesItem?.submenu ?? []);
  const landing = PRICING_PACKAGES.find((p) => p.id === 'landing');
  const brochure = PRICING_PACKAGES.find((p) => p.id === 'brochure');

  // Close menus on navigation.
  useEffect(() => {
    setMenuOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  // The 3D hero logo on inner pages is booted from the header (moved here from the old header).
  useEffect(() => {
    const host = document.querySelector('.hero-logo3d');
    if (!(host instanceof HTMLElement)) return;
    return bootHeroLogo(host);
  }, [pathname]);

  // Solid background after a little scroll, floating pill after the first screen part.
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 16);
      setPill(y > 160);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  // Mobile menu: lock scroll, make it inert while closed, trap focus while open.
  useEffect(() => {
    const drawer = drawerRef.current;
    document.documentElement.classList.toggle('sc-menu-on', menuOpen);
    if (drawer) {
      if (menuOpen) drawer.removeAttribute('inert');
      else drawer.setAttribute('inert', '');
    }
    if (!menuOpen) return;
    const t = window.setTimeout(() => closeRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        burgerRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !drawer) return;
      const nodes = drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey, true);
      document.documentElement.classList.remove('sc-menu-on');
    };
  }, [menuOpen]);

  // Mega menu: Escape closes and returns focus; leaving the header closes it.
  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        megaBtnRef.current?.focus();
      }
    };
    const onFocus = (e: FocusEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMegaOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('focusin', onFocus);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('focusin', onFocus);
    };
  }, [megaOpen]);

  const openMegaSoon = useCallback(() => {
    window.clearTimeout(megaTimer.current);
    setMegaOpen((open) => {
      if (!open) hoverOpenedAt.current = Date.now();
      return true;
    });
  }, []);
  const closeMegaSoon = useCallback(() => {
    window.clearTimeout(megaTimer.current);
    megaTimer.current = window.setTimeout(() => setMegaOpen(false), 180);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    burgerRef.current?.focus();
  }, []);

  const state = [
    'sc-hd',
    isHome && !scrolled ? 'is-over' : 'is-solid',
    pill ? 'is-pill' : '',
    megaOpen ? 'is-mega' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={headerRef}
      className={`site-header ${state}`}
      data-cta-location="header"
      data-contrast="hero"
      onMouseLeave={closeMegaSoon}
      onMouseEnter={() => window.clearTimeout(megaTimer.current)}
    >
      <header className="sc-hd__bar">
        <nav className="sc-hd__row" aria-label="תפריט ראשי">
          <Link href="/" prefetch={false} className="sc-hd__logo" aria-label="Top Webstack, לעמוד הבית">
            <BrandLogo height={34} />
          </Link>

          <ul className="sc-nav">
            {navItems.map((item) => {
              if (item.href === '/') return null;
              const current = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`));
              if (isServices(item)) {
                return (
                  <li key={item.name} className="sc-nav__item">
                    <button
                      ref={megaBtnRef}
                      type="button"
                      className="sc-nav__link sc-nav__btn"
                      aria-expanded={megaOpen}
                      aria-controls={megaId}
                      aria-current={current ? 'page' : undefined}
                      onClick={() => {
                        // a click right after hover-open keeps it open instead of toggling it shut
                        if (Date.now() - hoverOpenedAt.current < 700) return;
                        setMegaOpen((v) => !v);
                      }}
                      onMouseEnter={openMegaSoon}
                    >
                      {item.name}
                      <Chevron />
                    </button>
                  </li>
                );
              }
              const hasSub = Boolean(item.submenu && item.submenu.length > 0);
              return (
                <li key={item.name} className={`sc-nav__item${hasSub ? ' has-drop' : ''}`}>
                  <Link
                    href={item.href || '/'}
                    prefetch={false}
                    className="sc-nav__link"
                    aria-current={current ? 'page' : undefined}
                  >
                    {item.name}
                    {hasSub ? <Chevron /> : null}
                  </Link>
                  {hasSub ? (
                    <ul className="sc-drop">
                      {item.submenu!.map((sub) => (
                        <li key={sub.href + sub.name}>
                          <Link href={sub.href} prefetch={false}>
                            <b>{sub.name}</b>
                            {sub.description ? <span>{sub.description}</span> : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <div className="sc-hd__act">
            <a className="sc-hd__tel" href={`tel:${PHONE_TEL}`} dir="ltr" data-cta="true">
              {PHONE_DISPLAY}
            </a>
            <Link href="/contact" prefetch={false} className="sc-btn sc-btn--white sc-hd__cta" data-magnetic data-cta="true">
              ייעוץ חינם
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="sc-burger"
              aria-label="פתיחת תפריט"
              aria-expanded={menuOpen}
              aria-controls={drawerId}
              onClick={() => setMenuOpen(true)}
            >
              <i />
              <i />
              <i />
            </button>
          </div>
        </nav>

        {servicesItem ? (
          <div id={megaId} className="sc-mega" role="region" aria-label="שירותים" hidden={!megaOpen}>
            <div className="sc-mega__in">
              {megaGroups.map((group) => (
                <div key={group.title} className="sc-mega__col">
                  <p className="sc-mega__title">{group.title}</p>
                  <ul>
                    {group.items.map((sub) => (
                      <li key={sub.href + sub.name}>
                        <Link href={sub.href} prefetch={false}>
                          <b>{sub.name}</b>
                          {sub.description ? <span>{sub.description}</span> : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="sc-mega__card">
                <p className="sc-kicker"><i aria-hidden="true" />ייעוץ חינם, בלי התחייבות</p>
                <p className="sc-mega__big">
                  {landing ? <>דף נחיתה {landing.priceLabel}</> : null}
                  {brochure ? <><br />אתר תדמית {brochure.priceLabel}</> : null}
                </p>
                <div className="sc-mega__cta">
                  <Link href="/contact" prefetch={false} className="sc-btn sc-btn--white" data-cta="true">
                    לשיחת ייעוץ
                  </Link>
                  <Link href={servicesItem.href} prefetch={false} className="sc-more">
                    כל השירותים
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </header>

      <div
        id={drawerId}
        ref={drawerRef}
        className={`sc-mnav${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="תפריט"
      >
        <div className="sc-mnav__top">
          <Link href="/" prefetch={false} onClick={() => setMenuOpen(false)} aria-label="Top Webstack, לעמוד הבית">
            <BrandLogo height={26} loading="lazy" />
          </Link>
          <button ref={closeRef} type="button" className="sc-mnav__x" aria-label="סגירת תפריט" onClick={closeMenu}>
            <i />
            <i />
          </button>
        </div>
        <ul className="sc-mnav__list">
          {navItems.map((item, index) => {
            const hasSub = Boolean(item.submenu && item.submenu.length > 0);
            const open = openSub === item.name;
            const subId = `${drawerId}-sub-${index}`;
            return (
              <li key={item.name} className={open ? 'is-open' : undefined}>
                <div className="sc-mnav__row">
                  <Link href={item.href || '/'} prefetch={false} onClick={() => setMenuOpen(false)}>
                    <i dir="ltr">{String(index + 1).padStart(2, '0')}</i>
                    {item.name}
                  </Link>
                  {hasSub ? (
                    <button
                      type="button"
                      className="sc-mnav__plus"
                      aria-expanded={open}
                      aria-controls={subId}
                      aria-label={`${open ? 'סגירת' : 'פתיחת'} ${item.name}`}
                      onClick={() => setOpenSub(open ? null : item.name)}
                    />
                  ) : null}
                </div>
                {hasSub ? (
                  <ul id={subId} className="sc-mnav__sub" hidden={!open}>
                    {item.submenu!.map((sub) => (
                      <li key={sub.href + sub.name}>
                        <Link href={sub.href} prefetch={false} onClick={() => setMenuOpen(false)}>
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
        <div className="sc-mnav__foot">
          <Link href="/contact" prefetch={false} className="sc-btn sc-btn--white sc-btn--block" onClick={() => setMenuOpen(false)} data-cta="true">
            ייעוץ חינם
          </Link>
          <div className="sc-mnav__pair">
            <a href={`tel:${PHONE_TEL}`} dir="ltr" data-cta="true">{PHONE_DISPLAY}</a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" data-cta="true">וואטסאפ</a>
          </div>
        </div>
      </div>
    </div>
  );
}
