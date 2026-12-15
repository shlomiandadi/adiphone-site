/**
 * Homepage copy, taken verbatim from the live site (main branch components:
 * Services, ProcessSteps, Team, Technologies, Contact). Kept here as plain data
 * so server components can render it (the old components are client modules).
 */
export const HOME_SERVICES = [
  {
    title: 'פיתוח אתרים',
    description:
      'בניית אתרים מותאמים אישית עם טכנולוגיות מתקדמות ועיצוב מודרני. אנו מתמחים בבניית אתרים רספונסיביים, מהירים ומאובטחים.',
    link: '/services/web-development',
  },
  {
    title: 'קידום אורגני',
    description:
      'שירותי SEO מקצועיים להגדלת החשיפה האורגנית שלך בגוגל. כולל מחקר מילות מפתח, אופטימיזציה טכנית ובניית קישורים.',
    link: '/services/seo',
  },
  {
    title: 'קמפיינים ממומנים',
    description: 'ניהול קמפיינים ממומנים בגוגל ובפייסבוק. אנו מתמחים בבניית קמפיינים ממוקדים עם ROI גבוה.',
    link: '/services/ppc',
  },
  {
    title: 'פתרונות AI',
    description: 'שילוב טכנולוגיות AI מתקדמות בעסק שלך. צ׳אטבוטים, אוטומציה, ומערכות המלצה חכמות.',
    link: '/services/ai',
  },
  {
    title: 'עסק ב-ChatGPT',
    description: 'תביעת הפרופיל ב-ChatGPT Business Hub, אימות, עדכון פרטים ומעקב אחרי אזכורים וקליקים לאתר.',
    link: '/services/chatgpt-business-hub',
  },
  {
    title: 'מודעות ב-ChatGPT',
    description:
      'פרסום ממומן ב-ChatGPT: הקמת חשבון ב-Ads Manager, מודעות, רמזי הקשר ומדידה — תקציב המדיה ל-OpenAI בנפרד.',
    link: '/services/chatgpt-ads',
  },
] as const;

export const HOME_SERVICES_SUBTITLE = 'פתרונות דיגיטל מקצה לקצה לעסק שלך';

export const PROCESS_STEPS = [
  { title: 'פגישת ייעוץ', description: 'נפגש לשיחת היכרות ונבין את הצרכים והמטרות של העסק שלך' },
  { title: 'אפיון ותכנון', description: 'נגבש אסטרטגיה דיגיטלית מותאמת אישית עבורך' },
  { title: 'פיתוח ועיצוב', description: 'נפתח ונעצב את הפתרון הדיגיטלי המושלם עבורך' },
  { title: 'השקה וליווי', description: 'נשיק את הפרויקט ונלווה אותך בכל שלב בדרך להצלחה' },
] as const;

export const TEAM = [
  {
    name: 'עדי',
    role: 'מנכ"לית ומנהלת קריאייטיב',
    skills: ['עיצוב חווית משתמש', 'אנליטיקס ואופטימיזציה', 'עיצובים דינמיים'],
    bio: 'מומחית בעיצוב חווית משתמש ואנליטיקס, עם יכולת ייחודית לשלב בין אסתטיקה לביצועים. מובילה את החזון היצירתי של החברה ומתמחה בפיתוח פתרונות דיגיטליים חדשניים.',
  },
  {
    name: 'שלומי',
    role: 'מפתח Full Stack ומנהל פרויקטים',
    skills: ['פיתוח Full Stack', 'AI ואוטומציה', 'פתרונות מורכבים'],
    bio: 'מפתח Full Stack בעל ניסיון עשיר בפיתוח מערכות מורכבות, מתמחה באינטגרציית AI ואוטומציה. מוביל פרויקטים טכנולוגיים מאתגרים ומפתח פתרונות חדשניים.',
  },
] as const;

export const TECHNOLOGIES = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Python',
  'PHP',
  'Java',
  'Angular',
  'Vue.js',
  'Laravel',
  'WordPress',
  'Docker',
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'Django',
  'Spring',
  'NestJS',
] as const;

export const TECH_INTRO = 'אנחנו עובדים עם מגוון רחב של טכנולוגיות מתקדמות כדי להתאים את הפתרון המושלם עבור העסק שלך, כולל';

export const CONTACT_INTRO =
  'שיחת ייעוץ של 15 דקות – בחינם, בלי התחייבות. ספרו מה העסק צריך: אתר, חנות, קידום או בוט, ונחזור עם כיוון ברור.';
export const REPLY_LINE = 'מענה תוך שעתיים בשעות הפעילות';
export const HOURS_LINE = 'א-ה: 9:00-18:00';
export const ADDRESS_LINE = 'זמיר 95, פרדס חנה';
export const CONTACT_EMAILS = ['adiphoneseo@gmail.com', 'info@topwebstack.co.il', 'info@topwebstack.app'] as const;

/** Real delivery fact, worded as on the site (pardes-hana page / home FAQ). */
export const ONE_DAY_LINE = 'דף נחיתה ואתר תדמית ממוקד מוכנים ביום אחד מרגע קבלת התכנים מהעסק.';
export const ONE_DAY_TITLE = 'מוכן ביום אחד';
export const REPLY_FULL = 'מענה תוך שעתיים בשעות הפעילות (א׳–ה׳, 9:00–18:00)';
