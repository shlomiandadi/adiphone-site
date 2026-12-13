export type PortfolioDemoCategory = 'shop' | 'landing' | 'brochure' | 'card';

export type PortfolioDemo = {
  slug: string;
  business: string;
  industry: string;
  typeBadge: string;
  category: PortfolioDemoCategory;
  description: string;
  services: string[];
  liveUrl: string;
  poster: string;
  webm: string;
  mp4: string;
  durationSeconds: number;
  width: number;
  height: number;
  uploadDate: string;
};

export const FEATURED_DEMO_SLUGS = ['law', 'landing', 'card'] as const;

export const DEMO_CATEGORY_FILTERS: { id: 'all' | PortfolioDemoCategory; label: string }[] = [
  { id: 'all', label: 'הכל' },
  { id: 'shop', label: 'חנויות' },
  { id: 'landing', label: 'דפי נחיתה' },
  { id: 'brochure', label: 'אתרי תדמית' },
  { id: 'card', label: 'כרטיסי ביקור' },
];

const CLOUD = 'https://res.cloudinary.com/dooxg35gj';

function demoMedia(slug: string) {
  return {
    liveUrl: `https://${slug}.topwebstack.app`,
    poster: `${CLOUD}/image/upload/f_auto,q_auto/portfolio-demos/${slug}/poster`,
    webm: `${CLOUD}/video/upload/f_webm,q_auto/portfolio-demos/${slug}/demo-webm`,
    mp4: `${CLOUD}/video/upload/f_mp4,q_auto/portfolio-demos/${slug}/demo`,
    width: 1280,
    height: 720,
  };
}

function demoEntry(
  slug: string,
  category: PortfolioDemoCategory,
  business: string,
  industry: string,
  typeBadge: string,
  description: string,
  durationSeconds: number,
  services: string[] = [industry]
): PortfolioDemo {
  return {
    slug,
    business,
    industry,
    typeBadge,
    category,
    description,
    services,
    durationSeconds,
    uploadDate: '2026-12-08T00:00:00+02:00',
    ...demoMedia(slug),
  };
}

/**
 * Static showcase demos for /portfolio. Append another object to add a demo.
 * Kept out of Neon / Prisma on purpose.
 */
export const portfolioDemos: PortfolioDemo[] = [
  {
    slug: 'law',
    business: 'שורן ושות׳',
    industry: 'משרד עורכי דין',
    typeBadge: 'אתר דמו',
    category: 'brochure',
    description:
      'אתר תדמית למשרד עורכי דין בוטיק, עם רגע חתימה: חוזה שנגלל ומתוקן מול העיניים.',
    services: [
      'דיני חברות ועסקאות',
      'ליטיגציה וסכסוכים מסחריים',
      'מקרקעין ונדל״ן',
      'חוזים ומסחר',
      'דיני עבודה למעסיקים',
    ],
    liveUrl: 'https://law.topwebstack.app',
    poster:
      'https://res.cloudinary.com/dooxg35gj/image/upload/v1796589566/portfolio-demos/law/poster.webp',
    webm: 'https://res.cloudinary.com/dooxg35gj/video/upload/f_webm,q_auto/portfolio-demos/law/demo',
    mp4: 'https://res.cloudinary.com/dooxg35gj/video/upload/f_mp4,q_auto/portfolio-demos/law/demo',
    durationSeconds: 33,
    width: 1280,
    height: 720,
    uploadDate: '2026-12-06T00:00:00+02:00',
  },
  {
    slug: 'landing',
    business: 'אחיזה – אולם בולדרינג',
    industry: 'ספורט וכושר: אולם טיפוס קיר (בולדרינג)',
    typeBadge: 'דף נחיתה',
    category: 'landing',
    description:
      'אחיזה הוא דף נחיתה דמו לאולם בולדרינג בדיוני בתל אביב. המסר אחד — שיעור ניסיון לקבוצה קטנה — עם טופס לידים שאינו שולח מידע, ועם מצלמה שעולה על קיר טיפוס אמיתי לאורך שלבי ההרשמה. העסק, הכתובת והטלפון הם דוגמה בלבד, והאתר עוצב ונבנה ע״י Top Webstack.',
    services: [
      'מצלמת גלילה שעולה על קיר הטיפוס לאורך ארבעה שלבים',
      'טופס לידים עם הודעת הצלחה לדמו (לא שולח מידע)',
      'בחירת קהל יעד ושאלות נפוצות',
      'כפתור פעולה אחד שחוזר לאורך העמוד',
    ],
    liveUrl: 'https://landing.topwebstack.app',
    poster:
      'https://res.cloudinary.com/dooxg35gj/image/upload/f_auto,q_auto/portfolio-demos/landing/poster',
    webm: 'https://res.cloudinary.com/dooxg35gj/video/upload/f_webm,q_auto/portfolio-demos/landing/demo-webm',
    mp4: 'https://res.cloudinary.com/dooxg35gj/video/upload/f_mp4,q_auto/portfolio-demos/landing/demo',
    durationSeconds: 32,
    width: 1280,
    height: 720,
    uploadDate: '2026-12-06T00:00:00+02:00',
  },
  {
    slug: 'card',
    business: 'מאיה אור / סטודיו אור',
    industry: 'עיצוב תאורה',
    typeBadge: 'כרטיס ביקור דיגיטלי',
    category: 'card',
    description:
      'כרטיס ביקור דיגיטלי דמו למעצבת התאורה מאיה אור מסטודיו אור בתל אביב. במרכז עומד כרטיס תלת־ממדי שאפשר להטות ולהפוך, עם קוד QR לשמירת איש קשר, רציף פעולות לשיחה וואטסאפ ומייל, וגלריית עבודות שנפתחת לתצוגה. הדמות, הכתובת והטלפון בדיוניים, והאתר עוצב ונבנה ע״י Top Webstack.',
    services: [
      'כרטיס ביקור תלת־ממדי עם הטיה, הפיכה והחזר אור',
      'שמירת איש קשר בקובץ vCard ובקוד QR',
      'רציף יצירת קשר: שיחה, וואטסאפ, מייל, שיתוף ומפה',
      'גלריית עבודות עם החלקה הצידה ותצוגה מוגדלת',
    ],
    liveUrl: 'https://card.topwebstack.app',
    poster:
      'https://res.cloudinary.com/dooxg35gj/image/upload/f_auto,q_auto/portfolio-demos/card/poster',
    webm: 'https://res.cloudinary.com/dooxg35gj/video/upload/f_webm,q_auto/portfolio-demos/card/demo-webm',
    mp4: 'https://res.cloudinary.com/dooxg35gj/video/upload/f_mp4,q_auto/portfolio-demos/card/demo',
    durationSeconds: 25,
    width: 1280,
    height: 720,
    uploadDate: '2026-12-06T00:00:00+02:00',
  },
  demoEntry(
    'clinic',
    'brochure',
    'מרפאת ברוש',
    'מרפאת שיניים',
    'אתר דמו',
    'אתר תדמית דמו למרפאת ברוש, מרפאת שיניים בדיונית — דוגמת עבודה של Top Webstack.',
    31
  ),
  demoEntry(
    'food',
    'brochure',
    'רימון',
    'מסעדה, מטבח אש לבנטיני',
    'אתר דמו',
    'אתר תדמית דמו למסעדת רימון, מטבח אש לבנטיני — דוגמת עבודה, לא לקוח אמיתי.',
    25
  ),
  demoEntry(
    'arch',
    'brochure',
    'סטודיו מישור',
    'אדריכלות ועיצוב פנים',
    'אתר דמו',
    'אתר תדמית דמו לסטודיו מישור לאדריכלות ועיצוב פנים, שנבנה כדוגמת עבודה ב-Top Webstack.',
    29
  ),
  demoEntry(
    'solar',
    'landing',
    'קורן',
    'מערכות סולאריות לבית',
    'דף נחיתה',
    'דף נחיתה דמו לקורן, מערכות סולאריות לבית — אתר דמו עם מסר אחד לפנייה.',
    27
  ),
  demoEntry(
    'retreat',
    'brochure',
    'אורן ואבן',
    'צימרי בוטיק בגליל העליון',
    'אתר דמו',
    'אתר תדמית דמו לאורן ואבן, צימרי בוטיק בגליל העליון — דוגמת עבודה בדיונית.',
    33
  ),
  demoEntry(
    'psy',
    'brochure',
    'מקום',
    'קליניקה לפסיכותרפיה',
    'אתר דמו',
    'אתר תדמית דמו למקום, קליניקה לפסיכותרפיה — דוגמת עבודה של Top Webstack.',
    30
  ),
  demoEntry(
    'sail',
    'brochure',
    'רוח מערבית',
    'שיט במפרשית ממרינה הרצליה',
    'אתר דמו',
    'אתר תדמית דמו לרוח מערבית, שיט במפרשית ממרינה הרצליה — אתר דמו בלבד.',
    30
  ),
  demoEntry(
    'coffee',
    'shop',
    'בון',
    'חנות קפה',
    'חנות דמו',
    'חנות אונליין דמו לבון, חנות קפה — דוגמת עבודה ולא חנות פעילה.',
    31
  ),
  demoEntry(
    'shop',
    'shop',
    'נוגה',
    'חנות אונליין',
    'חנות דמו',
    'חנות אונליין דמו לנוגה — קטלוג דמו שנבנה כדוגמת עבודה ב-Top Webstack.',
    33
  ),
  demoEntry(
    'scent',
    'shop',
    'עטר',
    'חנות בשמים',
    'חנות דמו',
    'חנות דמו לעטר, חנות בשמים — אתר דמו לקטלוג ריחות, לא חנות אמיתית.',
    29
  ),
  demoEntry(
    'kids',
    'shop',
    'בונים',
    'חנות לילדים',
    'חנות דמו',
    'חנות דמו לבונים, חנות לילדים — דוגמת עבודה של חנות אונליין.',
    23
  ),
  demoEntry(
    'fashion',
    'shop',
    'גזרה',
    'חנות אופנה',
    'חנות דמו',
    'חנות דמו לגזרה, חנות אופנה — אתר דמו לקטלוג בגדים, בלי מכירה אמיתית.',
    30
  ),
  demoEntry(
    'drive',
    'landing',
    'ליין',
    'בית ספר לנהיגה',
    'דף נחיתה',
    'דף נחיתה דמו לליין, בית ספר לנהיגה — דוגמת עבודה עם מסר הרשמה אחד.',
    29
  ),
  demoEntry(
    'pilates',
    'landing',
    'ליבה',
    'סטודיו פילאטיס',
    'דף נחיתה',
    'דף נחיתה דמו לליבה, סטודיו פילאטיס — אתר דמו לשיעור ניסיון, לא סטודיו אמיתי.',
    27
  ),
  demoEntry(
    'mortgage',
    'landing',
    'קומה',
    'ייעוץ משכנתאות עצמאי',
    'דף נחיתה',
    'דף נחיתה דמו לקומה, ייעוץ משכנתאות עצמאי — דוגמת עבודה של Top Webstack.',
    36
  ),
  demoEntry(
    'aligners',
    'landing',
    'קשת',
    'אורתודונטיה ברעננה',
    'דף נחיתה',
    'דף נחיתה דמו לקשת, אורתודונטיה ברעננה — אתר דמו למיישרים, לא מרפאה אמיתית.',
    36
  ),
  demoEntry(
    'photo',
    'landing',
    'אורי נחום',
    'צלם',
    'דף נחיתה',
    'דף נחיתה דמו לאורי נחום, צלם — דוגמת עבודה למותג אישי, לא צלם אמיתי.',
    29
  ),
  demoEntry(
    'cpa',
    'landing',
    'מאזן',
    'משרד רואה חשבון',
    'דף נחיתה',
    'דף נחיתה דמו למאזן, משרד רואה חשבון — אתר דמו לפנייה ראשונה למשרד.',
    32
  ),
  demoEntry(
    'tattoo',
    'landing',
    'עלה ודיו',
    'סטודיו לקעקועים',
    'דף נחיתה',
    'דף נחיתה דמו לעלה ודיו, סטודיו לקעקועים — דוגמת עבודה בדיונית.',
    26
  ),
  demoEntry(
    'interior',
    'landing',
    'חלל',
    'עיצוב פנים',
    'דף נחיתה',
    'דף נחיתה דמו לחלל, עיצוב פנים — אתר דמו לתיק עבודות מעוצב.',
    30
  ),
  demoEntry(
    'piano',
    'landing',
    'טון',
    'סטודיו לפסנתר בירושלים',
    'דף נחיתה',
    'דף נחיתה דמו לטון, סטודיו לפסנתר בירושלים — דוגמת עבודה של Top Webstack.',
    36
  ),
  demoEntry(
    'cyber',
    'brochure',
    'חסון סייבר',
    'אבטחת סייבר',
    'אתר דמו',
    'אתר תדמית דמו לחסון סייבר, אבטחת סייבר — דוגמת עבודה, לא חברת אבטחה אמיתית.',
    30
  ),
  demoEntry(
    'winery',
    'brochure',
    'גיר',
    'יקב בוטיק',
    'אתר דמו',
    'אתר תדמית דמו לגיר, יקב בוטיק — דוגמת עבודה שנבנתה ב-Top Webstack.',
    36
  ),
  demoEntry(
    'ceramic',
    'brochure',
    'חומר',
    'סטודיו קרמיקה ביפו',
    'אתר דמו',
    'אתר תדמית דמו לחומר, סטודיו קרמיקה ביפו — דוגמת עבודה של Top Webstack.',
    36
  ),
  demoEntry(
    'renovate',
    'brochure',
    'קו ישר',
    'שיפוצים ובנייה',
    'אתר דמו',
    'אתר תדמית דמו לקו ישר, שיפוצים ובנייה — דוגמת עבודה של Top Webstack.',
    36
  ),
  demoEntry(
    'insure',
    'brochure',
    'כנף',
    'סוכנות ביטוח',
    'אתר דמו',
    'אתר תדמית דמו לכנף, סוכנות ביטוח — דוגמת עבודה של Top Webstack.',
    36
  ),
  demoEntry(
    'hvac',
    'brochure',
    'צינה',
    'מיזוג אוויר',
    'אתר דמו',
    'אתר תדמית דמו לצינה, מיזוג אוויר — דוגמת עבודה של Top Webstack.',
    40
  ),
  demoEntry(
    'electric',
    'brochure',
    'מתח ישר',
    'חשמלאי מוסמך',
    'אתר דמו',
    'אתר תדמית דמו למתח ישר, חשמלאי מוסמך — דוגמת עבודה של Top Webstack.',
    34
  ),
];

export function getPortfolioDemo(slug: string): PortfolioDemo | undefined {
  return portfolioDemos.find((demo) => demo.slug === slug);
}

export function getPortfolioDemosBySlugs(slugs: readonly string[]): PortfolioDemo[] {
  return slugs
    .map((slug) => getPortfolioDemo(slug))
    .filter((demo): demo is PortfolioDemo => Boolean(demo));
}

export function featuredPortfolioDemos(): PortfolioDemo[] {
  return getPortfolioDemosBySlugs(FEATURED_DEMO_SLUGS);
}

export function gridPortfolioDemos(): PortfolioDemo[] {
  return portfolioDemos.filter(
    (demo) => !(FEATURED_DEMO_SLUGS as readonly string[]).includes(demo.slug)
  );
}

export function portfolioDemoLazyPoster(src: string) {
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

export function iso8601Duration(seconds: number): string {
  return `PT${Math.round(seconds)}S`;
}

export function iso8601UploadDate(dateOrDatetime: string): string {
  const trimmed = dateOrDatetime.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return `${trimmed}T00:00:00+02:00`;
  }
  return trimmed;
}

export function portfolioDemoVideoObject(demo: PortfolioDemo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: `${demo.business} — ${demo.industry}`,
    description: demo.description,
    thumbnailUrl: demo.poster,
    contentUrl: demo.mp4,
    uploadDate: iso8601UploadDate(demo.uploadDate),
    duration: iso8601Duration(demo.durationSeconds),
  };
}

export function portfolioDemoVideoObjects() {
  return portfolioDemos.map(portfolioDemoVideoObject);
}
