import Hero3D from '../components/hero3d/Hero3D';
import LeadForm from '../components/LeadForm';
import GoogleReviews from '../components/GoogleReviews';
import LazyGoogleMap from '../components/LazyGoogleMap';
import BusinessDetails from '../components/BusinessDetails';
import SocialLinks from '../components/SocialLinks';

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Hero3D
        theme="contact"
        title="צור קשר"
        subtitle="שיחת ייעוץ של 15 דקות – בחינם. ספרו מה העסק צריך ונחזור עם כיוון ברור, בלי התחייבות."
        align="center"
        ctas={[
          { href: 'tel:+972509159951', label: 'חייגו: 050-9159951' },
          { href: '#contact-form', label: 'לטופס יצירת קשר', variant: 'secondary' },
        ]}
      />

      <section id="contact-form" data-reveal className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                איך אפשר ליצור קשר
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                מחפשים שותף לבניית אתר, לקידום בגוגל או לחנות אונליין? Top Webstak, מבית עדי פון תקשורת, יושבת בזמיר 95 בפרדס חנה-כרכור ומלווה עסקים מהאזור ומהארץ. בעמוד הזה אפשר להשאיר פרטים להצעת מחיר, לחייג ישירות או לשלוח הודעת וואטסאפ.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                אין טופס ארוך: שם, טלפון וסוג השירות – ונחזור אליכם לשיחת היכרות קצרה, בלי התחייבות.
              </p>
              <p className="rounded-xl bg-blue-50 px-4 py-3 text-base font-semibold text-blue-900 dark:bg-blue-950/40 dark:text-blue-100">
                מענה תוך שעתיים בשעות הפעילות (א׳–ה׳, 9:00–18:00)
              </p>
              <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed">
                אם אתם באזור פרדס חנה, חדרה, קיסריה, זכרון יעקב, נתניה או חיפה, אפשר גם לתאם פגישה. המפה למטה מציגה את הכתובת. אפשר להתקשר ל־<a href="tel:0509159951" className="text-blue-600 hover:underline">050-9159951</a> או לכתוב ל־<a href="mailto:adiphoneseo@gmail.com" className="text-blue-600 hover:underline">adiphoneseo@gmail.com</a> או ל־<a href="mailto:info@adi-phone.co.il" className="text-blue-600 hover:underline">info@adi-phone.co.il</a> או ל־<a href="mailto:info@topwebstack.app" className="text-blue-600 hover:underline" aria-label="שליחת דוא״ל אל info@topwebstack.app">info@topwebstack.app</a>.
              </p>
              <div className="mt-6">
                <SocialLinks variant="contact" />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                השאירו פרטים להצעת מחיר
              </h2>
              <LeadForm formName="contact_page" />
            </div>

            <GoogleReviews />

            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                איפה אנחנו נמצאים
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                זמיר 95, פרדס חנה-כרכור
              </p>
              <div className="mb-4">
                <BusinessDetails variant="page" />
              </div>
              <LazyGoogleMap />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
