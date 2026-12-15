'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { attachAttribution, createMetaLeadSubmitContext, trackGenerateLead } from '../../lib/tracking';
import {
  LEAD_PLACEHOLDER_EMAIL,
  LEAD_SERVICE_OPTIONS,
  defaultLeadMessage,
  labelForLeadService,
} from '../../lib/lead-form';

type Props = {
  formName: string;
  className?: string;
  compact?: boolean;
};

export default function LeadForm({ formName, className = '', compact = false }: Props) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSuccess('');

    if (!formData.name.trim()) {
      setError('נא למלא שם');
      setIsSubmitting(false);
      return;
    }
    if (!formData.phone.trim()) {
      setError('נא למלא מספר טלפון');
      setIsSubmitting(false);
      return;
    }
    if (!formData.service) {
      setError('נא לבחור סוג שירות');
      setIsSubmitting(false);
      return;
    }

    const serviceLabel = labelForLeadService(formData.service);
    const metaLead = createMetaLeadSubmitContext();

    try {
      const response = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        credentials: 'same-origin',
        body: JSON.stringify(
          attachAttribution({
            name: formData.name.trim(),
            phone: formData.phone.trim(),
            service: serviceLabel,
            service_key: formData.service,
            email: LEAD_PLACEHOLDER_EMAIL,
            message: defaultLeadMessage(serviceLabel),
            form_name: formName,
            meta_event_id: metaLead.meta_event_id,
            meta_consent: metaLead.meta_consent,
          })
        ),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to submit form');
      }

      trackGenerateLead(formName, { service_name: serviceLabel }, metaLead.meta_event_id);
      setSuccess('הטופס נשלח בהצלחה!');
      setFormData({ name: '', phone: '', service: '' });
      router.push('/thank-you');
    } catch (submitError) {
      console.error('Error submitting form:', submitError);
      setError(submitError instanceof Error ? submitError.message : 'שגיאה בשליחת הטופס');
    } finally {
      setIsSubmitting(false);
    }
  };

  const [bad, setBad] = useState<Record<string, boolean>>({});
  const FIELD_ERRORS: Record<string, string> = {
    name: 'נא למלא שם',
    phone: 'נא למלא מספר טלפון',
    service: 'נא לבחור סוג שירות',
  };
  const check = (name: keyof typeof formData) => setBad((b) => ({ ...b, [name]: !formData[name].trim() }));
  const id = (f: string) => `${formName}-${f}`;
  const field = (name: 'name' | 'phone' | 'service', label: string, input: React.ReactNode) => (
    <div className={`t8-fl${bad[name] ? ' t8-bad' : ''}`}>
      <label htmlFor={id(name)}>
        {label} <span className="t8-rq" aria-hidden="true">*</span>
      </label>
      {input}
      <span className="t8-er8" id={`${id(name)}-e`} aria-live="polite">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
        </svg>
        <span>{bad[name] ? FIELD_ERRORS[name] : ''}</span>
      </span>
    </div>
  );
  const aria = (name: string) => ({
    'aria-invalid': bad[name] ? true : undefined,
    'aria-describedby': `${id(name)}-e`,
  });

  return (
    <form
      onSubmit={(e) => {
        setBad({
          name: !formData.name.trim(),
          phone: !formData.phone.trim(),
          service: !formData.service,
        });
        handleSubmit(e);
      }}
      data-form-name={formName}
      className={`t8-form8 ${compact ? 't8-cmp' : ''} ${className}`}
      noValidate
    >
      {field(
        'name',
        'שם',
        <input
          type="text"
          id={id('name')}
          name="name"
          value={formData.name}
          onChange={handleChange}
          onBlur={() => formData.name && check('name')}
          autoComplete="name"
          className="t8-ip8"
          required
          {...aria('name')}
        />
      )}
      {field(
        'phone',
        'טלפון',
        <input
          type="tel"
          id={id('phone')}
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          onBlur={() => formData.phone && check('phone')}
          autoComplete="tel"
          inputMode="tel"
          className="t8-ip8 t8-ltr"
          required
          {...aria('phone')}
        />
      )}
      {field(
        'service',
        'סוג שירות',
        <select
          id={id('service')}
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="t8-ip8"
          required
          {...aria('service')}
        >
          <option value="">בחרו סוג שירות</option>
          {LEAD_SERVICE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}

      {error && (
        <div className="t8-sum8" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="t8-done8" role="status">
          {success}
        </div>
      )}

      <p className="t8-chk">
        בשליחת הטופס אני מאשר/ת את <a href="/privacy-policy">מדיניות הפרטיות</a>
      </p>
      <button type="submit" data-cta="true" disabled={isSubmitting} aria-busy={isSubmitting || undefined} className="t8-btn">
        <span className="t8-sp8" aria-hidden="true" />
        <span>{isSubmitting ? 'שולח...' : 'שלחו ואחזור אליכם עוד היום'}</span>
        <span className="t8-ar" aria-hidden="true">←</span>
      </button>

      <small>ללא התחייבות · מענה ישיר מצוות הפיתוח</small>
    </form>
  );
}
