'use client';

import LeadForm from './LeadForm';
import SocialLinks from './SocialLinks';

export default function Contact() {

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            צור קשר
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            שיחת ייעוץ של 15 דקות – בחינם, בלי התחייבות. ספרו מה העסק צריך: אתר, חנות, קידום או בוט, ונחזור עם כיוון ברור.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                פרטי קשר
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4 rtl:space-x-reverse">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true">
                      <use href="/images/tech-sprite.svg#phone" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">טלפון</h4>
                    <a href="tel:0509159951" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">0509159951</a>
                  </div>
                </div>

                <div className="flex items-start space-x-4 rtl:space-x-reverse">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600 dark:text-green-400" aria-hidden="true">
                      <use href="/images/tech-sprite.svg#envelope" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">אימייל</h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      <a href="mailto:adiphoneseo@gmail.com" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">adiphoneseo@gmail.com</a>
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <a href="mailto:info@topwebstack.co.il" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">info@topwebstack.co.il</a>
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      <a href="mailto:info@topwebstack.app" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors" aria-label="שליחת דוא״ל אל info@topwebstack.app">info@topwebstack.app</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 rtl:space-x-reverse">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-purple-600 dark:text-purple-400" aria-hidden="true">
                      <use href="/images/tech-sprite.svg#map-marker" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">כתובת</h4>
                    <p className="text-gray-600 dark:text-gray-300">זמיר 95, פרדס חנה</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 rtl:space-x-reverse">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-orange-600 dark:text-orange-400" aria-hidden="true">
                      <use href="/images/tech-sprite.svg#clock" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">שעות פעילות</h4>
                    <p className="text-gray-600 dark:text-gray-300">א-ה: 9:00-18:00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                עקבו אחרינו
              </h3>
              
              <SocialLinks variant="contact" />
            </div>
          </div>

          <div className="lg:col-span-2 h-full">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 h-full">
              <p className="mb-6 text-center text-base font-medium text-gray-700 dark:text-gray-300">
                מענה תוך שעתיים בשעות הפעילות
              </p>
              <LeadForm formName="homepage_contact" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
