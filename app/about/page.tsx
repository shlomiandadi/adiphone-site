import { FaUsers, FaLightbulb, FaHandshake, FaHeart } from 'react-icons/fa';
import Team from '../components/Team';
import Hero3D from '../components/hero3d/Hero3D';
import { t } from '../t8/cx';
import { Band, BandHead, Card, Grid } from '../t8/inner';

export default function AboutPage() {
  const values = [
    {
      icon: <FaUsers />,
      title: "לקוח במרכז",
      description: "אנחנו מאמינים שהצלחת הלקוח היא המפתח להצלחה שלנו. כל החלטה שאנחנו מקבלים מתחילה בשאלה - איך זה משרת את הלקוח?"
    },
    {
      icon: <FaLightbulb />,
      title: "חדשנות מתמדת",
      description: "אנחנו תמיד בחזית הטכנולוגיה, מחפשים דרכים חדשות לשפר ולייעל את הפתרונות שלנו."
    },
    {
      icon: <FaHandshake />,
      title: "שותפות אמיתית",
      description: "אנחנו לא רק ספקי שירות, אנחנו שותפים אמיתיים לדרך, מחויבים להצלחה המשותפת."
    },
    {
      icon: <FaHeart />,
      title: "איכות ללא פשרות",
      description: "כל פרויקט מקבל את מלוא תשומת הלב והמשאבים, עם דגש על איכות בכל פרט ופרט."
    }
  ];

  return (
    <div className={t('tpl')}>
      <Hero3D
        theme="about"
        title="אודות Top Webstack | פרדס חנה"
        subtitle="סוכנות דיגיטל לבניית אתרים, קידום אורגני ופיתוח מערכות מותאמות לעסקים"
        align="center"
        ctas={[
          { href: '/contact', label: 'צרו קשר' },
          { href: '/portfolio', label: 'תיק עבודות', variant: 'secondary' },
        ]}
      />

      {/* Mission Statement */}
      <Band tone="wt" sheet>
        <BandHead index={1} title="החזון שלנו" />
        <div className={t('vis8')}>
          <p>אנחנו מאמינים שטכנולוגיה צריכה לשרת את האדם ולא להפך. המשימה שלנו היא להפוך את העולם הדיגיטלי לנגיש, יעיל ומועיל יותר עבור כולם.</p>
          <p>אנחנו מחויבים לספק פתרונות טכנולוגיים חדשניים שמשפרים את חיי היומיום של אנשים ועסקים, תוך שמירה על ערכי הליבה שלנו: מצוינות, יושרה ושירות.</p>
          <p>הצוות שלנו, המורכב ממומחים מובילים בתחומם, עובד ללא לאות כדי להביא את הפתרונות המתקדמים ביותר ללקוחותינו, תוך התאמה מדויקת לצרכיהם הייחודיים.</p>
        </div>
      </Band>

      {/* Values Section */}
      <Band tone="mi">
        <BandHead index={2} title="הערכים שלנו" />
        <Grid cols={4}>
          {values.map((value, index) => (
            <Card key={index} n={index + 1} title={value.title} tone={index === 0 ? 'nv' : undefined}>
              <span className={t('ic8')} aria-hidden="true">
                {value.icon}
              </span>
              <p>{value.description}</p>
            </Card>
          ))}
        </Grid>
      </Band>

      <Team />

      {/* Who's behind the business + real links (facts only; TODOs for the owner) */}
      <Band tone="wt">
        <BandHead index={4} title="מי עומד מאחורי Top Webstack" />
        <div className={t('txt8')}>
          <p>
            Top Webstack היא סוכנות דיגיטל, הפועלת מפרדס חנה-כרכור
            (זמיר 95) ונותנת שירות לעסקים באזור ובפריסה ארצית מרחוק.
            {/* TODO(owner): הוסיפו כאן ביוגרפיה קצרה של הצוות (עדי, שלומי): שמות מלאים ותפקידים בפועל - עובדות בלבד, ללא המצאות. */}
          </p>
        </div>
        <div className={t('abl8')}>
          <a href="tel:+972509159951" className={t('btn nv')}>
            חייגו: 050-9159951
          </a>
          <a href="mailto:info@topwebstack.app" aria-label="שליחת דוא״ל אל info@topwebstack.app" className={t('btn ol')}>
            info@topwebstack.app
          </a>
          <a href="https://www.facebook.com/profile.php?id=61578707397365" target="_blank" rel="noopener noreferrer" className={t('btn ol')}>
            Facebook
          </a>
          <a href="https://www.linkedin.com/in/shlomi-malfuf-709961221/" target="_blank" rel="noopener noreferrer" className={t('btn ol')}>
            LinkedIn
          </a>
        </div>
      </Band>
    </div>
  );
}
