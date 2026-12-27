import {
  navigation,
  type NavigationItem,
} from '../../app/components/navigation-data.ts';

/** Injected after AEO/GEO when CMS header menu omits a new service link. */
export const REQUIRED_CHATGPT_NAV_LINK = {
  name: 'עסק ב-ChatGPT',
  href: '/services/chatgpt-business-hub',
  icon: 'code',
  description: 'תביעת הפרופיל, עדכון פרטים ומעקב אחרי אזכורים וקליקים',
} as const;

export const REQUIRED_CHATGPT_ADS_NAV_LINK = {
  name: 'מודעות ב-ChatGPT',
  href: '/services/chatgpt-ads',
  icon: 'code',
  description: 'הקמת חשבון, מודעות ומדידה ב-ChatGPT Ads Manager',
} as const;

const REQUIRED_SERVICE_NAV_INSERTS: Array<{
  after: string;
  link: { name: string; href: string; icon: string; description: string };
}> = [
  {
    after: '/services/web-development',
    link: {
      name: 'כרטיס ביקור דיגיטלי',
      href: '/services/digital-business-card',
      icon: 'globe',
      description: 'QR וקישור לפרטי קשר, וואטסאפ וניווט',
    },
  },
  {
    after: '/services/digital-business-card',
    link: {
      name: 'בניית דף נחיתה',
      href: '/services/landing-pages',
      icon: 'globe',
      description: 'עמוד אחד לקמפיין או לשירות בודד',
    },
  },
  {
    after: '/services/seo',
    link: {
      name: 'קידום אתרים לוקאלי',
      href: '/services/local-seo',
      icon: 'chart-line',
      description: 'גוגל ביזנס, מפות וקידום מקומי',
    },
  },
  {
    after: '/services/ppc',
    link: {
      name: 'פרסום בפייסבוק ובאינסטגרם',
      href: '/services/ppc/meta-ads',
      icon: 'chart-line',
      description: 'קמפיינים במטא תחת קידום ממומן',
    },
  },
  {
    after: '/services/ppc/meta-ads',
    link: {
      name: 'פרסום בטיקטוק',
      href: '/services/ppc/tiktok-ads',
      icon: 'chart-line',
      description: 'קמפיינים בטיקטוק תחת קידום ממומן',
    },
  },
  {
    after: '/services/software-development',
    link: {
      name: 'מערכת CRM מותאמת',
      href: '/services/crm',
      icon: 'code',
      description: 'ניהול לידים ולקוחות לפי התהליך שלכם',
    },
  },
  {
    after: '/services/ai',
    link: {
      name: 'אוטומציה לעסקים',
      href: '/services/automation',
      icon: 'code',
      description: 'בוט וואטסאפ, צ׳אט בוט ותהליכים חוזרים',
    },
  },
  {
    after: '/services/automation',
    link: {
      name: 'בוט AI לוואטסאפ',
      href: '/services/automation/whatsapp-ai-bot',
      icon: 'code',
      description: 'מענה 24/7, קליטת לידים והעברה לנציג',
    },
  },
];

function servicesSubmenu(item: NavigationItem): NavigationItem['submenu'] | undefined {
  if (item.href === '/services' && item.submenu?.length) return item.submenu;
  if (item.name === 'שירותים' && item.submenu?.length) return item.submenu;
  return undefined;
}

const FAQ_NAV_LINK: NavigationItem = {
  name: 'שאלות נפוצות',
  href: '/faq',
  icon: 'blog',
};

function withFaqNavItem(items: NavigationItem[]): NavigationItem[] {
  if (items.some((item) => item.href === FAQ_NAV_LINK.href)) return items;
  const next = [...items];
  const pricingIndex = next.findIndex((item) => item.href === '/pricing');
  const insertAt = pricingIndex >= 0 ? pricingIndex + 1 : next.length;
  next.splice(insertAt, 0, FAQ_NAV_LINK);
  return next;
}

export function withRequiredHeaderMenu(items: NavigationItem[] | null | undefined): NavigationItem[] {
  const base = withFaqNavItem(items && items.length > 0 ? items : navigation);

  return base.map((item) => {
    const submenu = servicesSubmenu(item);
    if (!submenu) return item;

    let nextSubmenu = [...submenu];

    if (!nextSubmenu.some((link) => link.href === REQUIRED_CHATGPT_NAV_LINK.href)) {
      const aeoIndex = nextSubmenu.findIndex((link) => link.href === '/services/aeo-geo');
      const insertAt = aeoIndex >= 0 ? aeoIndex + 1 : nextSubmenu.length;
      nextSubmenu.splice(insertAt, 0, { ...REQUIRED_CHATGPT_NAV_LINK });
    }

    if (!nextSubmenu.some((link) => link.href === REQUIRED_CHATGPT_ADS_NAV_LINK.href)) {
      const hubIndex = nextSubmenu.findIndex((link) => link.href === REQUIRED_CHATGPT_NAV_LINK.href);
      const insertAt = hubIndex >= 0 ? hubIndex + 1 : nextSubmenu.length;
      nextSubmenu.splice(insertAt, 0, { ...REQUIRED_CHATGPT_ADS_NAV_LINK });
    }

    for (const itemInsert of REQUIRED_SERVICE_NAV_INSERTS) {
      if (nextSubmenu.some((link) => link.href === itemInsert.link.href)) continue;
      const afterIndex = nextSubmenu.findIndex((link) => link.href === itemInsert.after);
      const insertAt = afterIndex >= 0 ? afterIndex + 1 : nextSubmenu.length;
      nextSubmenu.splice(insertAt, 0, { ...itemInsert.link });
    }

    return { ...item, submenu: nextSubmenu };
  });
}
