import './globals.css';
import './t8/t8.css';
import './t8/t8-site.css';
import './t8/t8-skin.css';
import './t8/t8-inner.css';
import type { Metadata, Viewport } from 'next';
import { Heebo } from 'next/font/google';
import Header from './components/Header';
import Footer from './components/Footer';
import Breadcrumbs from './components/Breadcrumbs';
import PageOffset from './components/PageOffset';
import Motion from './t8/Motion';
import ArticleToc from './t8/ArticleToc';
import { getShowcaseProjects, cld } from './components/showcase/data';
import { portfolioDemos } from '../lib/portfolioDemos';
import BreadcrumbSchema from './components/BreadcrumbSchema';
import { BreadcrumbLeafProvider } from './components/BreadcrumbLeaf';
import FloatingButtons from './components/FloatingButtons';
import CookieConsent from './components/CookieConsent';
import DeferredTags from './components/DeferredTags';
import {
  DeferredAccessibilityBar,
  DeferredAnalyticsTracker,
  DeferredChatbotWidget,
} from './components/DeferredWidgets';
import TopStrip from './components/TopStrip';
import { FALLBACK_LAYOUT_CMS, getLayoutCms } from '../lib/cms/layoutData';
import { withRequiredHeaderMenu } from '../lib/cms/headerMenu';
import {
  HARDCODED_FOOTER,
  type FooterView,
  withRequiredCheckLink,
  withRequiredContactEmails,
  withRequiredFaqLink,
  withRequiredServiceLinks,
  withRequiredSocialLinks,
  withServiceAreaColumn,
} from '../lib/cms/footerData';
import { isNetlifyProductionContext, META_PIXEL_ID } from '../lib/thirdPartyTags';
import { GA4_MEASUREMENT_ID } from '../lib/tracking';

function normalizeFooterForCompare(footer?: FooterView | null) {
  const base = withServiceAreaColumn(
    withRequiredServiceLinks(
      withRequiredFaqLink(
        withRequiredCheckLink(
          withRequiredSocialLinks(withRequiredContactEmails(footer || HARDCODED_FOOTER))
        )
      )
    )
  );
  return {
    name: base.name,
    description: base.description,
    copyrightText: base.copyrightText,
    columns: base.columns.map((col) => ({
      title: col.title,
      kind: col.kind,
      links: col.links.map((l) => ({
        title: l.title,
        url: l.url,
        ...(l.icon ? { icon: l.icon } : {}),
        ...(l.openInNewTab ? { openInNewTab: true } : {}),
      })),
    })),
  };
}

function normalizeHeaderForCompare(items?: Parameters<typeof withRequiredHeaderMenu>[0]) {
  return withRequiredHeaderMenu(items).map((item) => ({
    name: item.name,
    href: item.href,
    ...(item.submenu
      ? {
          submenu: item.submenu.map((sub) => ({
            name: sub.name,
            href: sub.href,
            ...(sub.description ? { description: sub.description } : {}),
            ...(sub.icon ? { icon: sub.icon } : {}),
          })),
        }
      : {}),
  }));
}

const DEFAULT_HEADER_SIGNATURE = JSON.stringify(normalizeHeaderForCompare(null));
const DEFAULT_FOOTER_SIGNATURE = JSON.stringify(normalizeFooterForCompare(null));

const MEGA_IMG = 'c_fill,g_north,w_600,h_396,f_auto,q_auto';

/** Images for the services mega menu: real projects and demo sites, so each service shows a different site. */
async function getMegaFeatured() {
  const projects = await getShowcaseProjects();
  const real = projects
    .filter((x) => x.image && x.slug !== 'panda-bot')
    .map((p) => ({ name: p.name, slug: p.slug, image: cld(p.image, MEGA_IMG), href: `/portfolio/${p.slug}` }));
  const demos = portfolioDemos.map((d) => ({
    name: d.business,
    slug: d.slug,
    image: cld(d.poster, MEGA_IMG),
    href: '/portfolio',
    category: d.category,
  }));
  const gallery = [];
  for (let i = 0; i < Math.max(real.length, demos.length); i++) {
    if (real[i]) gallery.push(real[i]);
    if (demos[i]) gallery.push(demos[i]);
  }
  return { featured: real[0] ?? null, gallery };
}

const heebo = Heebo({ 
  subsets: ['hebrew', 'latin'],
  // variable font: one file per subset covers every weight the design uses (300-900)
  display: 'swap',
  adjustFontFallback: true,
  fallback: ['Arial', 'Helvetica Neue', 'sans-serif'],
  preload: true,
  variable: '--font-heebo',
});

// first family name next/font generated for Heebo (used by the mobile hero font gate)
const HEEBO_FAMILY = heebo.style.fontFamily.split(',')[0].trim();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#03173A',
};

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_API_URL || 'https://topwebstack.co.il';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'בניית אתרים וקידום אורגני (SEO/AEO/GEO) לעסקים | Top Webstack',
    template: '%s | Top Webstack',
  },
  description: 'בניית אתרים, קידום בגוגל (SEO), קמפיינים ממומנים וקידום במנועי AI לעסקים. סוכנות דיגיטל מפרדס חנה. ייעוץ חינם: 050-9159951.',
  keywords: 'פיתוח אתרים, בניית אתרים, קידום אתרים, SEO, AEO, GEO, בניית חנויות, אפליקציות, שיווק דיגיטלי, Top Webstack',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'he_IL',
    siteName: 'Top Webstack',
    images: [
      {
        url: '/images/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Top Webstack – בניית וקידום אתרים',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/og-default.png'],
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let cms = FALLBACK_LAYOUT_CMS;
  try {
    cms = await getLayoutCms();
  } catch (error) {
    console.warn('Root layout CMS fallback (DB unavailable):', error);
  }
  const gaId = cms.tracking.ga || GA4_MEASUREMENT_ID;
  const pixelId = cms.tracking.pixel || META_PIXEL_ID;
  const loadGaBootstrap = isNetlifyProductionContext();
  const normalizedHeader = cms.headerMenu ? normalizeHeaderForCompare(cms.headerMenu) : null;
  const headerItemsProp =
    normalizedHeader && JSON.stringify(normalizedHeader) !== DEFAULT_HEADER_SIGNATURE
      ? normalizedHeader
      : undefined;
  const normalizedFooter = cms.footer ? normalizeFooterForCompare(cms.footer) : null;
  const footerProp =
    normalizedFooter && JSON.stringify(normalizedFooter) !== DEFAULT_FOOTER_SIGNATURE
      ? normalizedFooter
      : undefined;

  const megaFeatured = await getMegaFeatured();

  return (
    <html lang="he" dir="rtl" className={`scroll-smooth ${heebo.variable}`} suppressHydrationWarning>
      <head>
        <meta
          name="business-profile-verification"
          content="7arvAFpPO7bkHnxq-XsqsZkYvTneHwt8aZZtMft4Ab0"
        />
        <script
          id="t8-boot"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;if(innerWidth<1200&&document.fonts&&document.fonts.load){d.classList.add('t8-fw');var u=function(){d.classList.remove('t8-fw')};setTimeout(u,1800);document.fonts.load('700 40px '+${JSON.stringify(HEEBO_FAMILY)},'\u05d1\u05e0\u05d9\u05d9\u05ea Top').then(u,u)}}catch(e){}try{var d=document.documentElement;if(!('IntersectionObserver' in window))return;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('t8-js');}catch(e){}})();`,
          }}
        />
        <script
          id="consent-bootstrap"
          dangerouslySetInnerHTML={{
            __html: loadGaBootstrap
              ? `(function(){try{if(document.cookie.indexOf('cookie_consent_v1=')!==-1){document.documentElement.classList.add('has-consent');}}catch(e){}})();window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=window.gtag||gtag;gtag('consent','default',{'ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied','analytics_storage':'denied','functionality_storage':'denied','security_storage':'granted'});`
              : `(function(){try{if(document.cookie.indexOf('cookie_consent_v1=')!==-1){document.documentElement.classList.add('has-consent');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${heebo.className} t8-body min-h-screen flex flex-col antialiased`}>
        <BreadcrumbLeafProvider>
        <BreadcrumbSchema />
        <script
          id="a11y-restore"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var fs=localStorage.getItem('accessibility-fontSize');if(fs)document.documentElement.style.fontSize=fs+'px';var b=document.body;if(!b)return;if(localStorage.getItem('accessibility-highContrast')==='true')b.classList.add('high-contrast');if(localStorage.getItem('accessibility-highlightLinks')==='true')b.classList.add('highlight-links');var c=localStorage.getItem('accessibility-cursorSize');if(c)b.classList.add('cursor-'+c);}catch(e){}})();`,
          }}
        />
        <a href="#main-content" className="skip-to-main">
          דלג לתוכן הראשי
        </a>
        <CookieConsent />
        {cms.topStrip ? (
          <TopStrip
            text={cms.topStrip.text}
            backgroundColor={cms.topStrip.backgroundColor}
            textColor={cms.topStrip.textColor}
            linkUrl={cms.topStrip.linkUrl}
            linkText={cms.topStrip.linkText}
          />
        ) : null}
        <div className="t8-sbar" id="t8-sbar" aria-hidden="true" />
        <Header items={headerItemsProp} featured={megaFeatured.featured} gallery={megaFeatured.gallery} />
        <Motion />
        <PageOffset>
          <div id="site-breadcrumbs" className="container mx-auto min-w-0 max-w-full overflow-hidden px-4">
            <Breadcrumbs />
          </div>
        </PageOffset>
        <main id="main-content" className="flex-grow w-full">
          {children}
        </main>
        <ArticleToc />
        <Footer cmsFooter={footerProp} />
        <FloatingButtons />
        <div className="t8-cur" id="t8-cur" aria-hidden="true" />
        <DeferredAccessibilityBar />
        <DeferredTags gaId={gaId} pixelId={pixelId} />
        <DeferredAnalyticsTracker />
        <DeferredChatbotWidget />
        </BreadcrumbLeafProvider>
      </body>
    </html>
  );
}
