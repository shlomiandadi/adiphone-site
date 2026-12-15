import Hero3D from '../components/hero3d/Hero3D';
import LeadForm from '../components/LeadForm';
import GoogleReviews from '../components/GoogleReviews';
import LazyGoogleMap from '../components/LazyGoogleMap';
import BusinessDetails from '../components/BusinessDetails';
import SocialLinks from '../components/SocialLinks';
import { t } from '../t8/cx';
import { contactStageHtml } from '../components/hero3d/stages';
import { Band, BandHead } from '../t8/inner';

export default function Contact() {
  return (
    <div className={t('tpl')}>
      <Hero3D
        theme="contact"
        title="צור קשר"
        subtitle="שיחת ייעוץ של 15 דקות – בחינם. ספרו מה העסק צריך ונחזור עם כיוון ברור, בלי התחייבות."
        align="center"
        ctas={[
          { href: 'tel:+972509159951', label: 'חייגו: 050-9159951' },
          { href: '#contact-form', label: 'לטופס יצירת קשר', variant: 'secondary' },
        ]}
        stageHtml={contactStageHtml}
      />

      <Band tone="wt" sheet id="contact-form">
        <BandHead index={1} title="איך אפשר ליצור קשר" />
        <div className={t('ctg8')}>
          <div className={t('ctl8')}>
            <p className={t('lu8')}>
              מחפשים שותף לבניית אתר, לקידום בגוגל או לחנות אונליין? Top Webstack, יושבת בזמיר 95 בפרדס חנה-כרכור ומלווה עסקים מהאזור ומהארץ. בעמוד הזה אפשר להשאיר פרטים להצעת מחיר, לחייג ישירות או לשלוח הודעת וואטסאפ.
            </p>
            <p>
              אין טופס ארוך: שם, טלפון וסוג השירות – ונחזור אליכם לשיחת היכרות קצרה, בלי התחייבות.
            </p>
            <p className={t('hrs8')}>
              מענה תוך שעתיים בשעות הפעילות (א׳–ה׳, 9:00–18:00)
            </p>
            <p>
              אם אתם באזור פרדס חנה, חדרה, קיסריה, זכרון יעקב, נתניה או חיפה, אפשר גם לתאם פגישה. המפה למטה מציגה את הכתובת. אפשר להתקשר ל־<a href="tel:0509159951">050-9159951</a> או לכתוב ל־<a href="mailto:adiphoneseo@gmail.com">adiphoneseo@gmail.com</a> או ל־<a href="mailto:info@topwebstack.co.il">info@topwebstack.co.il</a> או ל־<a href="mailto:info@topwebstack.app" aria-label="שליחת דוא״ל אל info@topwebstack.app">info@topwebstack.app</a>.
            </p>
            <div className={t('soc8')}>
              <SocialLinks variant="contact" />
            </div>
          </div>

          <div className={t('form ctf8')}>
            <h2>השאירו פרטים להצעת מחיר</h2>
            <LeadForm formName="contact_page" />
          </div>
        </div>
      </Band>

      <Band tone="mi">
        <GoogleReviews />
      </Band>

      <Band tone="wt">
        <div className={t('mp8')}>
          <div className={t('mpt8')}>
            <h2>איפה אנחנו נמצאים</h2>
            <p className={t('adr8')}>זמיר 95, פרדס חנה-כרכור</p>
            <div className={t('bd8')}>
              <BusinessDetails variant="page" />
            </div>
          </div>
          <div className={t('mpm8')}>
            <LazyGoogleMap />
          </div>
        </div>
      </Band>
    </div>
  );
}
