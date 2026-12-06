export type PortfolioDemo = {
  slug: string;
  business: string;
  industry: string;
  typeBadge: string;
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
    uploadDate: '2026-12-06',
  },
  {
    slug: 'landing',
    business: 'אחיזה – אולם בולדרינג',
    industry: 'ספורט וכושר: אולם טיפוס קיר (בולדרינג)',
    typeBadge: 'דף נחיתה',
    description:
      'אחיזה הוא דף נחיתה דמו לאולם בולדרינג בדיוני בתל אביב. המסר אחד — שיעור ניסיון לקבוצה קטנה — עם טופס לידים שאינו שולח מידע, ועם מצלמה שעולה על קיר טיפוס אמיתי לאורך שלבי ההרשמה. העסק, הכתובת והטלפון הם דוגמה בלבד, והאתר עוצב ונבנה ע״י Top Webstak.',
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
    uploadDate: '2026-12-06',
  },
  {
    slug: 'card',
    business: 'מאיה אור / סטודיו אור',
    industry: 'עיצוב תאורה',
    typeBadge: 'כרטיס ביקור דיגיטלי',
    description:
      'כרטיס ביקור דיגיטלי דמו למעצבת התאורה מאיה אור מסטודיו אור בתל אביב. במרכז עומד כרטיס תלת־ממדי שאפשר להטות ולהפוך, עם קוד QR לשמירת איש קשר, רציף פעולות לשיחה וואטסאפ ומייל, וגלריית עבודות שנפתחת לתצוגה. הדמות, הכתובת והטלפון בדיוניים, והאתר עוצב ונבנה ע״י Top Webstak.',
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
    uploadDate: '2026-12-06',
  },
];

export function getPortfolioDemo(slug: string): PortfolioDemo | undefined {
  return portfolioDemos.find((demo) => demo.slug === slug);
}

export function iso8601Duration(seconds: number): string {
  return `PT${Math.round(seconds)}S`;
}

export function portfolioDemoVideoObject(demo: PortfolioDemo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: `${demo.business} — ${demo.industry}`,
    description: demo.description,
    thumbnailUrl: demo.poster,
    contentUrl: demo.mp4,
    uploadDate: demo.uploadDate,
    duration: iso8601Duration(demo.durationSeconds),
  };
}

export function portfolioDemoVideoObjects() {
  return portfolioDemos.map(portfolioDemoVideoObject);
}
