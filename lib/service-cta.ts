import type { PortfolioTopic } from './website-projects';

export type ServiceCtaCopy = {
  title: string;
  text: string;
  whatsappText: string;
  topic?: PortfolioTopic;
};

const SERVICE_CTA_BY_KEY: Record<string, ServiceCtaCopy> = {
  'web-development': {
    title: 'אתר תדמית מקצועי החל מ-1,499 ₪ - מוכן ביום אחד',
    text: 'שיחת ייעוץ של 15 דקות - בחינם. נבין מה צריך ונחזור עם הצעה ברורה, בלי התחייבות.',
    whatsappText: 'שלום, אשמח לקבוע שיחת ייעוץ לבניית אתר תדמית.',
    topic: 'websites',
  },
  wordpress: {
    title: 'אתר וורדפרס שתוכלו לעדכן לבד - החל מ-1,499 ₪, מוכן ביום אחד',
    text: 'שיחת ייעוץ של 15 דקות - בחינם. נבדוק אם וורדפרס מתאים לעסק שלכם.',
    whatsappText: 'שלום, אשמח לקבוע שיחת ייעוץ לאתר וורדפרס.',
    topic: 'wordpress',
  },
  ecommerce: {
    title: 'חנות אונליין עם סליקה ישראלית – נתחיל מאפיון השבוע',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. בלי הבטחות מחיר שלא בדקנו איתכם.',
    whatsappText: 'שלום, אשמח לקבוע שיחת ייעוץ לחנות אונליין.',
    topic: 'ecommerce',
  },
  seo: {
    title: 'נבדוק מה עוצר את האתר בגוגל',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. נסביר מה כדאי לתקן קודם ומה אפשר לדחות, בלי התחייבות.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על קידום אורגני.',
    topic: 'seo',
  },
  ppc: {
    title: 'קמפיין ממומן יכול להתחיל להביא פניות כבר בימים הקרובים',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. נגדיר יעד מדיד לפני שמוציאים שקל על מודעות.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על קידום ממומן.',
    topic: 'seo',
  },
  'aeo-geo': {
    title: 'נכין את האתר להופעה בתשובות של מנועי AI',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. נבדוק אם העסק מוכן ל-AEO/GEO.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על קידום במנועי AI.',
    topic: 'seo',
  },
  'chatgpt-business-hub': {
    title: 'רוצים לבדוק אם אפשר לתבוע פרופיל ב-ChatGPT?',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. נבדוק זכאות ומה חסר לפני תביעה — בלי הבטחת המלצות.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על הקמת פרופיל ב-ChatGPT Business Hub.',
    topic: 'seo',
  },
  'chatgpt-ads': {
    title: 'רוצים לבדוק אם אפשר לפרסם ב-ChatGPT?',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. נבדוק זכאות וקטגוריה לפני הקמת חשבון — בלי הבטחת פניות.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על פרסום ממומן ב-ChatGPT.',
    topic: 'seo',
  },
  ai: {
    title: 'בוט AI שעונה ללקוחות באתר ובוואטסאפ',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. נאפיין מה הבוט צריך לענות ומה לא.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על בוט AI לעסק.',
    topic: 'software',
  },
  analytics: {
    title: 'נחבר מדידה אמיתית לפניות ומכירות',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. בלי דשבורד יפה שלא אומר כלום.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על אנליטיקס ומדידה.',
    topic: 'seo',
  },
  'mobile-apps': {
    title: 'אפיון אפליקציה לפני שמתחילים לפתח',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. נבין אם צריך אפליקציה, אתר, או משהו קטן יותר.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על פיתוח אפליקציה.',
    topic: 'apps',
  },
  'software-development': {
    title: 'מערכת מותאמת לפי תהליך העסק – לא תבנית גנרית',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. נמפה מה באמת צריך לבנות.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על פיתוח מערכת מותאמת.',
    topic: 'software',
  },
  'ui-design': {
    title: 'עיצוב ממשק שמוביל לפנייה, לא רק למראה יפה',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. נסתכל על האתר הקיים או על הרעיון.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על עיצוב UI/UX.',
    topic: 'ui',
  },
  cloud: {
    title: 'תשתית ענן יציבה לאתר ולמערכת',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. נבדוק אחסון, גיבוי ומהירות.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על שירותי ענן.',
    topic: 'software',
  },
  services: {
    title: 'שיחת ייעוץ של 15 דקות – בחינם, בלי התחייבות',
    text: 'ספרו מה העסק צריך: אתר, חנות, קידום או בוט. נחזור עם כיוון ברור עוד היום.',
    whatsappText: 'שלום, אשמח לקבוע שיחת ייעוץ קצרה.',
    topic: 'websites',
  },
  'digital-business-card': {
    title: 'כרטיס ביקור דיגיטלי החל מ-399 ₪ - מוכן ביום אחד',
    text: 'שיחת ייעוץ של 15 דקות - בחינם. נגדיר מי מופיע על הכרטיס ואילו פעולות חשובות.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על כרטיס ביקור דיגיטלי.',
    topic: 'websites',
  },
  'landing-pages': {
    title: 'דף נחיתה ממוקד לקמפיין - החל מ-799 ₪, מוכן ביום אחד',
    text: 'שיחת ייעוץ של 15 דקות - בחינם. נחדד מסר אחד וטופס שעובד בנייד.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על בניית דף נחיתה.',
    topic: 'websites',
  },
  crm: {
    title: 'מערכת ניהול לידים לפי התהליך שלכם',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. נמפה מאיפה מגיע ליד ומי חייב לראות אותו.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על מערכת CRM מותאמת.',
    topic: 'software',
  },
  'local-seo': {
    title: 'נסדר את גוגל ביזנס ואת האותות המקומיים',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. בלי הבטחת מיקום במפות.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על קידום מקומי וגוגל ביזנס.',
    topic: 'seo',
  },
  automation: {
    title: 'אוטומציה לתהליך אחד שחוזר כל יום',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. נבדיל בין בוט וואטסאפ לבין סוכן AI.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על אוטומציה לעסקים.',
    topic: 'software',
  },
  'whatsapp-ai-bot': {
    title: 'בוט AI לוואטסאפ עם מענה ראשון והעברה לנציג',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. נאפיין מה הבוט עונה ומה עובר לאדם.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על בוט AI לוואטסאפ.',
    topic: 'software',
  },
  'meta-ads': {
    title: 'קמפיין פייסבוק ואינסטגרם עם מעקב פניות',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. החשבון נשאר על שם העסק.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על פרסום בפייסבוק ובאינסטגרם.',
    topic: 'seo',
  },
  'tiktok-ads': {
    title: 'נבדוק אם טיקטוק בכלל מתאים לעסק',
    text: 'שיחת ייעוץ של 15 דקות – בחינם. בלי לשרוף תקציב על ערוץ לא מתאים.',
    whatsappText: 'שלום, אשמח לשיחת ייעוץ על פרסום בטיקטוק.',
    topic: 'seo',
  },
  local: {
    title: 'אתר מקומי שעובד בטלפון - החל מ-1,499 ₪, מוכן ביום אחד',
    text: 'שיחת ייעוץ של 15 דקות - בחינם. נתאים את האתר לעיר ולאזור השירות שלכם.',
    whatsappText: 'שלום, אשמח לקבוע שיחת ייעוץ לבניית אתר לעסק מקומי.',
    topic: 'websites',
  },
};

const PATH_TO_KEY: Record<string, string> = {
  '/services/web-development': 'web-development',
  '/services/web-development/lawyers': 'web-development',
  '/services/web-development/clinics': 'web-development',
  '/services/web-development/accountants': 'web-development',
  '/services/wordpress': 'wordpress',
  '/services/ecommerce': 'ecommerce',
  '/services/seo': 'seo',
  '/services/organic-seo': 'seo',
  '/services/ppc': 'ppc',
  '/services/paid-promotion': 'ppc',
  '/services/aeo-geo': 'aeo-geo',
  '/services/chatgpt-business-hub': 'chatgpt-business-hub',
  '/services/chatgpt-ads': 'chatgpt-ads',
  '/services/ai': 'ai',
  '/services/analytics': 'analytics',
  '/services/mobile-apps': 'mobile-apps',
  '/services/app-development': 'mobile-apps',
  '/services/software-development': 'software-development',
  '/services/software': 'software-development',
  '/services/ui-design': 'ui-design',
  '/services/cloud': 'cloud',
  '/services': 'services',
  '/services/digital-business-card': 'digital-business-card',
  '/services/landing-pages': 'landing-pages',
  '/services/crm': 'crm',
  '/services/local-seo': 'local-seo',
  '/services/automation': 'automation',
  '/services/automation/whatsapp-ai-bot': 'whatsapp-ai-bot',
  '/services/ppc/meta-ads': 'meta-ads',
  '/services/ppc/tiktok-ads': 'tiktok-ads',
};

export function getServiceCta(keyOrPath?: string): ServiceCtaCopy {
  if (!keyOrPath) return SERVICE_CTA_BY_KEY.services;
  if (SERVICE_CTA_BY_KEY[keyOrPath]) return SERVICE_CTA_BY_KEY[keyOrPath];
  if (PATH_TO_KEY[keyOrPath] && SERVICE_CTA_BY_KEY[PATH_TO_KEY[keyOrPath]]) {
    return SERVICE_CTA_BY_KEY[PATH_TO_KEY[keyOrPath]];
  }
  if (keyOrPath.startsWith('/services/bniyat-atarim-')) {
    return SERVICE_CTA_BY_KEY.local;
  }
  return SERVICE_CTA_BY_KEY.services;
}
