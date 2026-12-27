/** Services hub list: text copied verbatim from the live /services page (titles, descriptions, links, features). */
export type HubService = { title: string; description: string; link: string; features: string[] };

export const SERVICES_HUB: HubService[] = [
  {
    title: "בניית אתרים",
    description: "אתרי תדמית החל מ-1,499 ₪ (מוכן ביום אחד), דפי נחיתה וחנויות כנכס דיגיטלי לעסק",
    link: "/services/web-development",
    features: ["אתר תדמית החל מ-1,499 ₪", "מוכן ביום אחד", "חנות החל מ-2,999 ₪", "וורדפרס"]
  },
  {
    title: "קידום אתרים",
    description: "קידום אורגני מקצועי שמביא תוצאות אמיתיות",
    link: "/services/seo",
    features: ["מחקר מילות מפתח", "אופטימיזציה טכנית", "בניית קישורים", "תוכן איכותי"]
  },
  {
    title: "בניית אתרי וורדפרס",
    description: "אתרים מקצועיים ומותאמים אישית בוורדפרס",
    link: "/services/wordpress",
    features: ["עיצוב מותאם אישית", "ביצועים מהירים", "אבטחה מתקדמת", "ממשק ניהול נוח"]
  },
  {
    title: "חנויות אינטרנט",
    description: "חנויות אונליין מתקדמות שמגדילות מכירות",
    link: "/services/ecommerce",
    features: ["חווית קנייה מעולה", "ניהול מלאי", "שילוב סליקה", "אבטחת עסקאות"]
  },
  {
    title: "פיתוח אפליקציות",
    description: "אפליקציות מובייל חדשניות לכל הפלטפורמות",
    link: "/services/mobile-apps",
    features: ["Cross-Platform", "UX/UI מתקדם", "ביצועים מהירים", "אבטחה מובנית"]
  },
  {
    title: "עיצוב ממשק משתמש",
    description: "עיצוב חוויות דיגיטליות מרהיבות",
    link: "/services/ui-design",
    features: ["עיצוב ממוקד משתמש", "עיצוב רספונסיבי", "זהות מותג", "אינטראקציות חכמות"]
  },
  {
    title: "קמפיינים ממומנים",
    description: "ניהול קמפיינים שמביאים תוצאות מדידות",
    link: "/services/ppc",
    features: ["Google Ads", "מדיה חברתית", "רימרקטינג", "אופטימיזציה"]
  },
  {
    title: "פרסום בפייסבוק ובאינסטגרם",
    description: "קמפיינים במטא תחת קידום ממומן: קהלים, קריאייטיב ומעקב המרות",
    link: "/services/ppc/meta-ads",
    features: ["פייסבוק", "אינסטגרם", "פיקסל", "קהלים"]
  },
  {
    title: "פרסום בטיקטוק",
    description: "קידום ממומן בטיקטוק: פורמטים קצרים ומדידת פניות",
    link: "/services/ppc/tiktok-ads",
    features: ["TikTok Ads", "קריאייטיב", "פיקסל", "מדידה"]
  },
  {
    title: "אנליטיקס ומדידה",
    description: "ניתוח נתונים מתקדם לקבלת החלטות מבוססות מידע",
    link: "/services/analytics",
    features: ["Google Analytics 4", "דוחות מותאמים", "מעקב המרות", "אופטימיזציה"]
  },
  {
    title: "פיתוח תוכנה",
    description: "פתרונות תוכנה מתקדמים ומותאמים אישית",
    link: "/services/software-development",
    features: ["פיתוח מותאם", "ארכיטקטורה", "אבטחת מידע", "תחזוקה ותמיכה"]
  },
  {
    title: "פתרונות AI",
    description: "שילוב טכנולוגיות AI חדשניות בעסק שלכם",
    link: "/services/ai",
    features: ["צ'אטבוטים חכמים", "עיבוד שפה טבעית", "מערכות המלצה", "אוטומציה"]
  },
  {
    title: "קידום במנועי AI (AEO/GEO)",
    description: "שהעסק יופיע בתשובות של ChatGPT, Google AI ו-Perplexity",
    link: "/services/aeo-geo",
    features: ["מחקר שאלות", "תוכן בפורמט תשובה", "נתונים מובנים", "חיזוק זהות העסק"]
  },
  {
    title: "עסק ב-ChatGPT (Business Hub)",
    description: "תביעת הפרופיל, אימות וניהול Insights ב-ChatGPT Business Hub",
    link: "/services/chatgpt-business-hub",
    features: [
      "תביעת הפרופיל ואימות",
      "עדכון פרטים וקטגוריה",
      "מעקב אחרי אזכורים וקליקים",
      "חיבור לקידום במנועי AI",
    ],
  },
  {
    title: "מודעות ב-ChatGPT",
    description: "פרסום ממומן ב-ChatGPT Ads Manager: הקמת חשבון, מודעות, מדידה וניהול קמפיינים",
    link: "/services/chatgpt-ads",
    features: [
      "בדיקת זכאות ומדיניות",
      "הקמת חשבון ובעלות אצלכם",
      "רמזי הקשר וקריאייטיב",
      "אופטימיזציה ודיווח",
    ],
  },
  {
    title: "כרטיס ביקור דיגיטלי",
    description: "QR וקישור לפרטי קשר, וואטסאפ וניווט - החל מ-399 ₪, מוכן ביום אחד",
    link: "/services/digital-business-card",
    features: ["החל מ-399 ₪", "מוכן ביום אחד", "QR וקישור קצר", "עדכון מרכזי"]
  },
  {
    title: "בניית דף נחיתה",
    description: "עמוד אחד לקמפיין או לשירות בודד, עם טופס ומדידה - מוכן ביום אחד",
    link: "/services/landing-pages",
    features: ["מוכן ביום אחד", "טופס ווואטסאפ", "פיקסל", "דף נחיתה החל מ-799 ₪"]
  },
  {
    title: "מערכת CRM מותאמת",
    description: "ניהול לידים ולקוחות לפי התהליך שלכם, לא תוכנת מדף",
    link: "/services/crm",
    features: ["צינור לידים", "כרטיס לקוח", "הרשאות", "חיבור לואטסאפ"]
  },
  {
    title: "קידום אתרים לוקאלי",
    description: "ניהול גוגל ביזנס, מפות וקידום מקומי לעסק באזור",
    link: "/services/local-seo",
    features: ["גוגל ביזנס", "מפות", "NAP", "עמודי אזור"]
  },
  {
    title: "אוטומציה לעסקים",
    description: "תהליכים, בוט וואטסאפ וצ׳אט בוט — סוכני AI בעמוד AI",
    link: "/services/automation",
    features: ["WhatsApp Business", "בוט וואטסאפ", "צ׳אט בוט", "חיבור מערכות"]
  },
  {
    title: "בוט AI לוואטסאפ",
    description: "מענה 24/7, קליטת לידים, שאלות נפוצות והעברה לנציג בוואטסאפ",
    link: "/services/automation/whatsapp-ai-bot",
    features: ["בוט AI לוואטסאפ", "קליטת לידים", "העברה לנציג", "WhatsApp Business"]
  },
  {
    title: "שירותי ענן",
    description: "פתרונות ענן מתקדמים לעסקים צומחים",
    link: "/services/cloud",
    features: ["תשתיות ענן", "גיבוי ו-DR", "אבטחת מידע", "ניטור ותחזוקה"]
  }
];
