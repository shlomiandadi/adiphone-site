import React from 'react';
import Link from 'next/link';
import { FaSearch, FaWordpress, FaShoppingCart, FaMobileAlt, FaPaintBrush, FaBullhorn, FaChartLine, FaCode, FaBrain, FaCloud, FaRobot, FaAddressCard, FaMapMarkerAlt, FaCogs, FaUsers } from 'react-icons/fa';
import { AGENCY_PROVIDER, SERVICES_HUB_ITEMS, buildServiceJsonLd } from '../../lib/service-schema';
import { absoluteUrl } from '../../lib/seo';
import { CITY_SERVICE_AREAS } from '../../lib/service-areas';
import Hero3D from '../components/hero3d/Hero3D';
import ServiceCtaBanner from '../components/ServiceCtaBanner';
import WebDevNicheHub from '../components/WebDevNicheHub';
import { t } from '../t8/cx';
import { servicesStageHtml } from '../components/hero3d/stages';
import { pad2 } from '../t8/ui';
import { Band, BandHead } from '../t8/inner';

export default function ServicesPage() {
  const services = [
    {
      title: "בניית אתרים",
      description: "אתרי תדמית החל מ-1,499 ₪ (מוכן ביום אחד), דפי נחיתה וחנויות כנכס דיגיטלי לעסק",
      icon: <FaCode className="w-8 h-8 text-blue-600" />,
      image: "/images/services/web-development.svg",
      link: "/services/web-development",
      features: ["אתר תדמית החל מ-1,499 ₪", "מוכן ביום אחד", "חנות החל מ-2,999 ₪", "וורדפרס"]
    },
    {
      title: "קידום אתרים",
      description: "קידום אורגני מקצועי שמביא תוצאות אמיתיות",
      icon: <FaSearch className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800",
      link: "/services/seo",
      features: ["מחקר מילות מפתח", "אופטימיזציה טכנית", "בניית קישורים", "תוכן איכותי"]
    },
    {
      title: "בניית אתרי וורדפרס",
      description: "אתרים מקצועיים ומותאמים אישית בוורדפרס",
      icon: <FaWordpress className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800",
      link: "/services/wordpress",
      features: ["עיצוב מותאם אישית", "ביצועים מהירים", "אבטחה מתקדמת", "ממשק ניהול נוח"]
    },
    {
      title: "חנויות אינטרנט",
      description: "חנויות אונליין מתקדמות שמגדילות מכירות",
      icon: <FaShoppingCart className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
      link: "/services/ecommerce",
      features: ["חווית קנייה מעולה", "ניהול מלאי", "שילוב סליקה", "אבטחת עסקאות"]
    },
    {
      title: "פיתוח אפליקציות",
      description: "אפליקציות מובייל חדשניות לכל הפלטפורמות",
      icon: <FaMobileAlt className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
      link: "/services/mobile-apps",
      features: ["Cross-Platform", "UX/UI מתקדם", "ביצועים מהירים", "אבטחה מובנית"]
    },
    {
      title: "עיצוב ממשק משתמש",
      description: "עיצוב חוויות דיגיטליות מרהיבות",
      icon: <FaPaintBrush className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800",
      link: "/services/ui-design",
      features: ["עיצוב ממוקד משתמש", "עיצוב רספונסיבי", "זהות מותג", "אינטראקציות חכמות"]
    },
    {
      title: "קמפיינים ממומנים",
      description: "ניהול קמפיינים שמביאים תוצאות מדידות",
      icon: <FaBullhorn className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
      link: "/services/ppc",
      features: ["Google Ads", "מדיה חברתית", "רימרקטינג", "אופטימיזציה"]
    },
    {
      title: "פרסום בפייסבוק ובאינסטגרם",
      description: "קמפיינים במטא תחת קידום ממומן: קהלים, קריאייטיב ומעקב המרות",
      icon: <FaBullhorn className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
      link: "/services/ppc/meta-ads",
      features: ["פייסבוק", "אינסטגרם", "פיקסל", "קהלים"]
    },
    {
      title: "פרסום בטיקטוק",
      description: "קידום ממומן בטיקטוק: פורמטים קצרים ומדידת פניות",
      icon: <FaBullhorn className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
      link: "/services/ppc/tiktok-ads",
      features: ["TikTok Ads", "קריאייטיב", "פיקסל", "מדידה"]
    },
    {
      title: "אנליטיקס ומדידה",
      description: "ניתוח נתונים מתקדם לקבלת החלטות מבוססות מידע",
      icon: <FaChartLine className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
      link: "/services/analytics",
      features: ["Google Analytics 4", "דוחות מותאמים", "מעקב המרות", "אופטימיזציה"]
    },
    {
      title: "פיתוח תוכנה",
      description: "פתרונות תוכנה מתקדמים ומותאמים אישית",
      icon: <FaCode className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
      link: "/services/software-development",
      features: ["פיתוח מותאם", "ארכיטקטורה", "אבטחת מידע", "תחזוקה ותמיכה"]
    },
    {
      title: "פתרונות AI",
      description: "שילוב טכנולוגיות AI חדשניות בעסק שלכם",
      icon: <FaBrain className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
      link: "/services/ai",
      features: ["צ'אטבוטים חכמים", "עיבוד שפה טבעית", "מערכות המלצה", "אוטומציה"]
    },
    {
      title: "קידום במנועי AI (AEO/GEO)",
      description: "שהעסק יופיע בתשובות של ChatGPT, Google AI ו-Perplexity",
      icon: <FaRobot className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?w=800",
      link: "/services/aeo-geo",
      features: ["מחקר שאלות", "תוכן בפורמט תשובה", "נתונים מובנים", "חיזוק זהות העסק"]
    },
    {
      title: "עסק ב-ChatGPT (Business Hub)",
      description: "תביעת הפרופיל, אימות וניהול Insights ב-ChatGPT Business Hub",
      icon: <FaBrain className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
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
      icon: <FaBrain className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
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
      icon: <FaAddressCard className="w-8 h-8 text-blue-600" />,
      image: "/images/services/web-development.svg",
      link: "/services/digital-business-card",
      features: ["החל מ-399 ₪", "מוכן ביום אחד", "QR וקישור קצר", "עדכון מרכזי"]
    },
    {
      title: "בניית דף נחיתה",
      description: "עמוד אחד לקמפיין או לשירות בודד, עם טופס ומדידה - מוכן ביום אחד",
      icon: <FaBullhorn className="w-8 h-8 text-blue-600" />,
      image: "/images/services/web-development.svg",
      link: "/services/landing-pages",
      features: ["מוכן ביום אחד", "טופס ווואטסאפ", "פיקסל", "דף נחיתה החל מ-799 ₪"]
    },
    {
      title: "מערכת CRM מותאמת",
      description: "ניהול לידים ולקוחות לפי התהליך שלכם, לא תוכנת מדף",
      icon: <FaUsers className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
      link: "/services/crm",
      features: ["צינור לידים", "כרטיס לקוח", "הרשאות", "חיבור לואטסאפ"]
    },
    {
      title: "קידום אתרים לוקאלי",
      description: "ניהול גוגל ביזנס, מפות וקידום מקומי לעסק באזור",
      icon: <FaMapMarkerAlt className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800",
      link: "/services/local-seo",
      features: ["גוגל ביזנס", "מפות", "NAP", "עמודי אזור"]
    },
    {
      title: "אוטומציה לעסקים",
      description: "תהליכים, בוט וואטסאפ וצ׳אט בוט — סוכני AI בעמוד AI",
      icon: <FaCogs className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
      link: "/services/automation",
      features: ["WhatsApp Business", "בוט וואטסאפ", "צ׳אט בוט", "חיבור מערכות"]
    },
    {
      title: "בוט AI לוואטסאפ",
      description: "מענה 24/7, קליטת לידים, שאלות נפוצות והעברה לנציג בוואטסאפ",
      icon: <FaRobot className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
      link: "/services/automation/whatsapp-ai-bot",
      features: ["בוט AI לוואטסאפ", "קליטת לידים", "העברה לנציג", "WhatsApp Business"]
    },
    {
      title: "שירותי ענן",
      description: "פתרונות ענן מתקדמים לעסקים צומחים",
      icon: <FaCloud className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
      link: "/services/cloud",
      features: ["תשתיות ענן", "גיבוי ו-DR", "אבטחת מידע", "ניטור ותחזוקה"]
    }
  ];

  const hubServiceSchema = buildServiceJsonLd({
    name: 'שירותי בניית וקידום אתרים לעסקים',
    description:
      'בניית אתרים, קידום בגוגל, חנויות אונליין, אפליקציות, עיצוב UI/UX, פיתוח תוכנה ופתרונות דיגיטל לעסקים.',
    path: '/services',
  });

  const hubCatalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'השירותים של Top Webstack',
    itemListElement: SERVICES_HUB_ITEMS.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
      item: {
        '@type': 'Service',
        name: item.name,
        url: absoluteUrl(item.path),
        provider: AGENCY_PROVIDER,
      },
    })),
  };

  return (
    <div className={t('tpl')}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubCatalogSchema) }} />
      <Hero3D
        theme="services"
        title="השירותים שלנו"
        subtitle="פתרונות דיגיטליים מקצועיים להצלחת העסק שלכם"
        align="center"
        ctas={[{ href: '/contact', label: 'צרו קשר' }]}
        stageHtml={servicesStageHtml(services.length)}
        marquee={services.slice(0, 8).map((s) => s.title)}
      />

      {/* Services list */}
      <Band tone="wt" sheet>
        <div className={t('rows7 svl8')}>
          {services.map((service, index) => (
            <Link key={index} href={service.link} className={t('r7')}>
              <span className={t('no')} aria-hidden="true">
                {pad2(index + 1)}
              </span>
              <h3>{service.title}</h3>
              <div className={t('dd')}>
                <p>{service.description}</p>
                <ul className={t('sl svf8')}>
                  {service.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
              <span className={t('go')} aria-hidden="true">
                ←
              </span>
            </Link>
          ))}
        </div>
      </Band>

      <WebDevNicheHub />

      <Band tone="dk">
        <BandHead title="בניית אתרים לפי אזור" side="עמוד ייעודי לכל אזור שירות – בלי לחפש בתפריט העליון." />
        <ul className={t('ar8')}>
          {CITY_SERVICE_AREAS.map((city) => (
            <li key={city.href}>
              <Link href={city.href}>
                <span className={t('an8')}>{city.name}</span>
                <span className={t('ab8')}>{city.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className={t('more8')}>
          <Link href="/services/aeo-geo" className={t('btn o')}>
            הופעה בתשובות של ChatGPT ו-Gemini
          </Link>
        </p>
      </Band>

      <ServiceCtaBanner serviceKey="services" />
    </div>
  );
} 