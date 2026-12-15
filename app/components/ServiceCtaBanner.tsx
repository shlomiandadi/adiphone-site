import Link from 'next/link';
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from '../../lib/pricing';
import { t } from '../t8/cx';
import { isolateLatinPhrases } from '../../lib/bidi';
import { getServiceCta } from '../../lib/service-cta';

type Props = {
  title?: string;
  text?: string;
  image?: string;
  imageAlt?: string;
  whatsappText?: string;
  serviceKey?: string;
};

export default function ServiceCtaBanner({
  title,
  text,
  image,
  imageAlt = 'פרויקט מהתיק שלנו',
  whatsappText,
  serviceKey,
}: Props) {
  const fallback = getServiceCta(serviceKey);
  const heading = title || fallback.title;
  const body = text || fallback.text;
  const waText = whatsappText || fallback.whatsappText;

  return (
    <section data-cta-location="service-page" className={t('zs bl cta8')}>
      <div className={t('w')}>
        <div className={t('cta6')}>
          <div className={t('l rz')}>
            <h2>{isolateLatinPhrases(heading)}</h2>
            <p className={t('lead')}>{body}</p>
            <a className={t('phone')} href={`tel:${PHONE_TEL}`} aria-label={`חייגו לייעוץ ${PHONE_DISPLAY}`}>
              <bdi dir="ltr">{PHONE_DISPLAY}</bdi>
            </a>
            <div className={t('cta')}>
              <Link
                href="/contact#contact-form"
                data-cta="true"
                data-cta-location="service-page"
                className={t('btn wh mag')}
              >
                קבעו שיחת ייעוץ <span className={t('ar')} aria-hidden="true">←</span>
              </Link>
              <a
                href={whatsappUrl(waText)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="true"
                data-cta-location="service-page"
                className={t('btn o mag')}
              >
                וואטסאפ עכשיו
              </a>
            </div>
          </div>
          {image ? (
            <div className={t('ctv8')}>
              <div className={t('sh71 br')}>
                <span className={t('bb')} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt={imageAlt} loading="lazy" decoding="async" width={640} height={400} />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
