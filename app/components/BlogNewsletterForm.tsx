'use client';

import { useState } from 'react';
import { ContactService } from '@prisma/client';
import { t } from '../t8/cx';
import { attachAttribution, createMetaLeadSubmitContext, trackGenerateLead } from '../../lib/tracking';

export default function BlogNewsletterForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: 'מתעניין/ת בניוזלטר',
    service: ContactService.OTHER,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('שולח...');

    const metaLead = createMetaLeadSubmitContext();

    try {
      const response = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify(
          attachAttribution({
            ...formData,
            form_name: 'newsletter',
            meta_event_id: metaLead.meta_event_id,
            meta_consent: metaLead.meta_consent,
          })
        ),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'שגיאה בשליחת הטופס');
      }
      trackGenerateLead('newsletter', {}, metaLead.meta_event_id);
      setStatus('תודה על ההרשמה לניוזלטר! נשלח לך עדכונים בקרוב.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: 'מתעניין/ת בניוזלטר',
        service: ContactService.OTHER,
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('אירעה שגיאה בהרשמה לניוזלטר. אנא נסה שוב.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className={t('nl8')}>
      <h3>
        הירשם לניוזלטר
      </h3>
      <p className={t('nls8')}>
        קבל עדכונים על פוסטים חדשים וטיפים שימושיים
      </p>

      <form onSubmit={handleSubmit} data-form-name="newsletter" className={t('nlf8')}>
        <div>
          <label htmlFor="name">
            שם מלא
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className={t('nli8')}
          />
        </div>

        <div>
          <label htmlFor="email">
            דוא&quot;ל
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className={t('nli8')}
          />
        </div>

        <div>
          <label htmlFor="phone">
            טלפון
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={t('nli8')}
          />
        </div>

        {status && (
          <div className={t('nlm8', status.includes('תודה') ? 'nok8' : 'nbd8')} role="status">
            {status}
          </div>
        )}

        <div className={t('nla8')}>
          <p className={t('nlp8')}>
            בשליחת הטופס אני מאשר/ת את{' '}
            <a href="/privacy-policy">
              מדיניות הפרטיות
            </a>
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className={t('btn wh nlb8')}
          >
            {isSubmitting ? 'שולח...' : 'הרשמה לניוזלטר'}
          </button>
        </div>
      </form>
    </div>
  );
}
