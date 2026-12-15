import Link from 'next/link';
import {
  PHONE_DISPLAY,
  packagesForService,
  whatsappUrl,
  type PricingPackage,
} from '../../lib/pricing';
import { t } from '../t8/cx';
import { Band, BandHead } from '../t8/inner';

interface ServicePricingProps {
  serviceType: string;
  heading?: string;
  /** Replaces the default intro (including links to /pricing). */
  intro?: string;
  /** Hide website price-list links; footer CTA goes to /contact instead. */
  omitWebsitePriceList?: boolean;
}

/** 8.1 price rail card (`.ru7 .rc`). Same package data, links and tracking attributes as before. */
export function PackageCard({ pkg, i, more }: { pkg: PricingPackage; i: number; more?: { href: string; label: string } }) {
  const hl = !!pkg.highlighted;
  return (
    <div className={t('rc', hl && 'hl')} style={{ ['--i' as string]: i }}>
      <div className={t('stop')} aria-hidden="true" />
      {hl && <p className={t('badge')}>הבחירה הנפוצה לעסק מקומי</p>}
      <h3>{pkg.name}</h3>
      <p className={t('price')}>
        {pkg.priceLabel.startsWith('החל מ-') ? (
          <>
            <small>החל מ-</small>
            {pkg.priceLabel.slice('החל מ-'.length)}
          </>
        ) : (
          pkg.priceLabel
        )}
      </p>
      <p>{pkg.summary}</p>
      <ul>
        {pkg.includes.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <div className={t('bt')}>
        <a
          href={whatsappUrl(pkg.whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          data-package-name={pkg.name}
          data-cta-location="pricing"
          className={t('btn', hl ? 'wh' : 'nv')}
        >
          וואטסאפ: <bdi dir="ltr">{PHONE_DISPLAY}</bdi>
        </a>
        <Link
          href="/contact"
          data-cta="true"
          data-package-name={pkg.name}
          data-cta-location="pricing"
          className={t('btn', hl ? 'o' : 'ol')}
        >
          השאירו פרטים
        </Link>
      </div>
      {more ? (
        <Link href={more.href} className={t('rcm8')}>
          {more.label}
        </Link>
      ) : null}
    </div>
  );
}

function PricingPageLink() {
  return (
    <Link href="/pricing" className={t('more')}>
      מחירון בניית אתרים
    </Link>
  );
}

export default function ServicePricing({
  serviceType,
  heading,
  intro,
  omitWebsitePriceList = false,
}: ServicePricingProps) {
  const plans = packagesForService(serviceType);
  const blockHeading = heading || 'מחירון בניית אתרים';
  const defaultIntroWithPlans =
    'מחירי פתיחה מאושרים. הפירוט המלא, תוספות והשוואת חבילות נמצאים ב';

  return (
    <Band tone="mi">
      <BandHead
        title={blockHeading}
        side={
          plans.length > 0 ? (
            intro ?? (
              <>
                {defaultIntroWithPlans}
                <PricingPageLink />.
              </>
            )
          ) : (
            <>
              לשירות הזה נמסור הצעת מחיר אחרי שיחת אפיון. למחירי פתיחה של בניית אתרים ראו את{' '}
              <PricingPageLink />.
            </>
          )
        }
      />

      {plans.length > 0 && (
        <div className={t('ru7 rz', plans.length < 3 && 'few8')}>
          <div className={t('scale')} aria-hidden="true">
            <i />
          </div>
          <div className={t('rcs')}>
            {plans.map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} i={i} />
            ))}
          </div>
        </div>
      )}

      <div className={t('prf8')}>
        {omitWebsitePriceList && plans.length > 0 ? (
          <Link href="/contact" data-cta="true" data-cta-location="pricing" className={t('btn nv')}>
            קבלו הצעת מחיר
          </Link>
        ) : (
          <>
            <p>
              {plans.length > 0
                ? 'המחיר הסופי נקבע לפי היקף הפרויקט. לפירוט מלא ולתוספות (תחזוקה, אחסון, תוכן ו-SEO):'
                : 'רוצים לראות כמה עולה לבנות אתר?'}
            </p>
            <Link href="/pricing" className={t('btn nv')}>
              למחירון בניית אתרים <span className={t('ar')} aria-hidden="true">←</span>
            </Link>
          </>
        )}
      </div>
    </Band>
  );
}
