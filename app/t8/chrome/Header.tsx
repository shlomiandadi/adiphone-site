'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { NavigationItem } from '../../components/navigation-data';
import { withRequiredHeaderMenu } from '../../../lib/cms/headerMenu';
import { whatsappHrefForPath } from '../../../lib/whatsapp';
import { PHONE_DISPLAY, PHONE_TEL, PRICING_PACKAGES } from '../../../lib/pricing';
import { t } from '../cx';
import HeaderSearch from './HeaderSearch';

type SubItem = NonNullable<NavigationItem['submenu']>[number];
export type MegaProject = {
  name: string;
  slug: string;
  image: string | null;
  width?: number;
  height?: number;
  href?: string;
  category?: string;
};

/** Service href -> demo category whose poster fits that service best. */
function serviceCategory(href: string): string | null {
  if (/landing/.test(href)) return 'landing';
  if (/business-card|card/.test(href)) return 'card';
  if (/ecommerce|store|shop|chanut/.test(href)) return 'shop';
  return null;
}

/** Mega-menu columns. Links come from the CMS menu; this only decides which column each one sits in. */
const MEGA_GROUPS: { title: string; hrefs: string[] }[] = [
  { title: 'קידום', hrefs: ['/services/seo', '/services/local-seo', '/services/aeo-geo', '/services/chatgpt-business-hub', '/services/chatgpt-ads'] },
  {
    title: 'בניית אתרים',
    hrefs: ['/services/web-development', '/services/landing-pages', '/services/wordpress', '/services/ecommerce', '/services/digital-business-card', '/pricing'],
  },
  { title: 'פרסום ומדידה', hrefs: ['/services/ppc', '/services/ppc/meta-ads', '/services/ppc/tiktok-ads', '/services/analytics', '/services/ui-design'] },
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
const LOGO = '/brand/logo-horizontal-transparent.svg';

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z" />
  </svg>
);

export default function Header({
  items,
  featured,
  gallery = [],
}: {
  items?: NavigationItem[] | null;
  featured?: MegaProject | null;
  gallery?: MegaProject[];
}) {
  const navItems = withRequiredHeaderMenu(items);
  const pathname = usePathname() || '/';
  const [megaOpen, setMegaOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [hovered, setHovered] = useState<SubItem | null>(null);
  const headerRef = useRef<HTMLElement>(null);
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
  // Each service gets its own picture: a matching demo when there is one, else the next project in turn.
  const megaImages = useMemo(() => {
    const map = new Map<string, string>();
    const pool = gallery.filter((g) => g.image);
    if (pool.length === 0) return map;
    const subs = megaGroups.flatMap((group) => group.items);
    const used = new Set<string>();
    // First the services that have a matching demo (landing page, card, shop)...
    for (const sub of subs) {
      const cat = serviceCategory(sub.href);
      const pick = cat ? pool.find((g) => g.category === cat && !used.has(g.image as string)) : undefined;
      if (pick?.image) {
        used.add(pick.image);
        map.set(sub.href + sub.name, pick.image);
      }
    }
    // ...then the rest take the remaining sites in turn.
    const rest = pool.filter((g) => !used.has(g.image as string));
    let next = 0;
    for (const sub of subs) {
      const key = sub.href + sub.name;
      if (map.has(key)) continue;
      const pick = (rest.length ? rest : pool)[next++ % (rest.length || pool.length)];
      if (pick?.image) map.set(key, pick.image);
    }
    return map;
  }, [megaGroups, gallery]);
  const megaImage = (hovered && megaImages.get(hovered.href + hovered.name)) || featured?.image || null;
  const landing = PRICING_PACKAGES.find((p) => p.id === 'landing');
  const brochure = PRICING_PACKAGES.find((p) => p.id === 'brochure');

  useEffect(() => {
    setMenuOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  // html state classes drive the design CSS: mega menu, mobile menu, compact header after scrolling
  useEffect(() => {
    document.documentElement.classList.toggle('t8-mega-on', megaOpen);
  }, [megaOpen]);

  useEffect(() => {
    const d = document.documentElement;
    let raf = 0;
    let on = false;
    const read = () => {
      raf = 0;
      const next = window.scrollY > 160;
      if (next !== on) {
        on = next;
        d.classList.toggle('t8-scrolled', on);
        if (!on) setMegaOpen(false);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Mobile menu: lock scroll, inert while closed, focus trap while open.
  useEffect(() => {
    const drawer = drawerRef.current;
    document.documentElement.classList.toggle('t8-mnav-on', menuOpen);
    if (drawer) {
      if (menuOpen) drawer.removeAttribute('inert');
      else drawer.setAttribute('inert', '');
    }
    if (!menuOpen) return;
    const tm = window.setTimeout(() => closeRef.current?.focus(), 300);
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
      window.clearTimeout(tm);
      window.removeEventListener('keydown', onKey, true);
      document.documentElement.classList.remove('t8-mnav-on');
    };
  }, [menuOpen]);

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

  const openMega = useCallback(() => {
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

  const isCurrent = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

  return (
    <>
      <header
        ref={headerRef}
        id="t8-hd"
        className={`${t('hd')} site-header`}
        data-cta-location="header"
        onMouseLeave={closeMegaSoon}
        onMouseEnter={() => window.clearTimeout(megaTimer.current)}
      >
        <div className={t('w')}>
          <Link href="/" prefetch={false} className={t('logo')} aria-label="Top Webstack, לעמוד הבית">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="Top Webstack" width={136} height={34} style={{ aspectRatio: '4/1' }} />
          </Link>
          <nav className={t('nav')} aria-label="ראשי">
            {navItems.map((item) => {
              if (item.href === '/') return null;
              if (isServices(item)) {
                return (
                  <button
                    key={item.name}
                    ref={megaBtnRef}
                    type="button"
                    className={t('ddb', isCurrent(item.href) && 'on')}
                    aria-expanded={megaOpen}
                    aria-controls={megaId}
                    onClick={() => {
                      if (Date.now() - hoverOpenedAt.current < 700) return;
                      setMegaOpen((v) => !v);
                    }}
                    onMouseEnter={openMega}
                  >
                    {item.name} <span className={t('cv')} aria-hidden="true" />
                  </button>
                );
              }
              const hasSub = Boolean(item.submenu && item.submenu.length > 0);
              return (
                <span key={item.name} className={t('ni', hasSub && 'has')}>
                  <Link
                    href={item.href || '/'}
                    prefetch={false}
                    className={t(isCurrent(item.href) && 'on')}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                  >
                    {item.name}
                  </Link>
                  {hasSub ? (
                    <span className={t('drop')}>
                      {item.submenu!.map((sub) => (
                        <Link key={sub.href + sub.name} href={sub.href} prefetch={false}>
                          {sub.name}
                        </Link>
                      ))}
                    </span>
                  ) : null}
                </span>
              );
            })}
          </nav>
          <div className={t('act')}>
            <HeaderSearch items={navItems} />
            <a className={t('tel')} href={`tel:${PHONE_TEL}`} data-cta="true">
              {PHONE_DISPLAY}
            </a>
            <Link href="/contact" prefetch={false} className={t('btn wh mag')} data-cta="true">
              ייעוץ חינם
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className={t('burger')}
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
        </div>

        {servicesItem ? (
          <div id={megaId} className={t('mega')} role="region" aria-label="שירותים" onMouseLeave={() => setHovered(null)}>
            <div className={t('w mg')}>
              {megaGroups.map((group) => (
                <div key={group.title} className={t('mc')}>
                  <p className={t('hx4')}>{group.title}</p>
                  {group.items.map((sub) => (
                    <Link
                      key={sub.href + sub.name}
                      href={sub.href}
                      prefetch={false}
                      tabIndex={megaOpen ? undefined : -1}
                      className={t(hovered === sub && 'on71')}
                      onMouseEnter={() => setHovered(sub)}
                      onFocus={() => setHovered(sub)}
                    >
                      <b>{sub.name}</b>
                      {sub.description ? <span>{sub.description}</span> : null}
                    </Link>
                  ))}
                </div>
              ))}
              <Link
                className={t('mf tilt')}
                href={hovered ? hovered.href : featured ? `/portfolio/${featured.slug}` : '/portfolio'}
                prefetch={false}
                tabIndex={megaOpen ? undefined : -1}
              >
                <span className={t('mi')}>
                  {megaImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={megaImage} src={megaImage} alt="" loading="lazy" width={600} height={396} />
                  ) : null}
                </span>
                <span className={t('k')}>
                  <i />
                  {hovered ? 'שירות' : featured ? 'פרויקט נבחר' : 'ייעוץ חינם, בלי התחייבות'}
                </span>
                <b>{hovered ? hovered.name : featured ? featured.name : 'כל השירותים'}</b>
                {hovered?.description ? <span className={t('sv71')}>{hovered.description}</span> : null}
                {!hovered && landing && brochure ? (
                  <span className={t('sv71')}>
                    דף נחיתה {landing.priceLabel} · אתר תדמית {brochure.priceLabel}
                  </span>
                ) : null}
                <span className={t('btn wh')}>
                  {hovered ? 'לעמוד השירות' : 'ייעוץ חינם'} <span className={t('ar')}>←</span>
                </span>
              </Link>
            </div>
          </div>
        ) : null}
      </header>

      <div id={drawerId} ref={drawerRef} className={t('mnav')} role="dialog" aria-modal="true" aria-label="תפריט">
        <div className={t('mt')}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="Top Webstack" width={104} height={26} loading="lazy" style={{ width: 104, height: 26 }} />
          <button ref={closeRef} type="button" className={t('mx')} aria-label="סגירת תפריט" onClick={closeMenu}>
            <i />
            <i />
          </button>
        </div>
        <ul className={t('ml')}>
          {navItems.map((item, index) => {
            const hasSub = Boolean(item.submenu && item.submenu.length > 0);
            const open = openSub === item.name;
            const subId = `${drawerId}-s${index}`;
            return (
              <li key={item.name} className={t(hasSub && 'mo', open && 'op')}>
                <Link href={item.href || '/'} prefetch={false} onClick={() => setMenuOpen(false)}>
                  <i dir="ltr">{String(index + 1).padStart(2, '0')}</i>
                  {item.name}
                </Link>
                {hasSub ? (
                  <>
                    <button
                      type="button"
                      className={t('pl')}
                      aria-expanded={open}
                      aria-controls={subId}
                      aria-label={`${open ? 'סגירת' : 'פתיחת'} ${item.name}`}
                      onClick={() => setOpenSub(open ? null : item.name)}
                    />
                    <div id={subId} className={t('ms')}>
                      {item.submenu!.map((sub) => (
                        <Link key={sub.href + sub.name} href={sub.href} prefetch={false} onClick={() => setMenuOpen(false)}>
                          {sub.name}
                        </Link>
                      ))}
                      {isServices(item) ? (
                        <Link className={t('all')} href={item.href} prefetch={false} onClick={() => setMenuOpen(false)}>
                          כל השירותים ←
                        </Link>
                      ) : null}
                    </div>
                  </>
                ) : null}
              </li>
            );
          })}
        </ul>
        <div className={t('mb')}>
          <Link href="/contact" prefetch={false} className={t('btn wh')} onClick={() => setMenuOpen(false)} data-cta="true">
            ייעוץ חינם <span className={t('ar')}>←</span>
          </Link>
          <div className={t('mb2')}>
            <a href={`tel:${PHONE_TEL}`} data-cta="true">
              <PhoneIcon />
              <span dir="ltr">{PHONE_DISPLAY}</span>
            </a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" data-cta="true">
              וואטסאפ
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
