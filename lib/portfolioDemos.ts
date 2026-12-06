export type PortfolioDemo = {
  slug: string;
  business: string;
  industry: string;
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
];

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
