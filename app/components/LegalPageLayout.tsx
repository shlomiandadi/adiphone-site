import type { ReactNode } from 'react';
import Link from 'next/link';
import Breadcrumbs from './Breadcrumbs';
import BusinessDetails from './BusinessDetails';
import { t } from '../t8/cx';
import {
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_HREF,
} from '../../lib/cms/footerData';

export type LegalTocItem = {
  id: string;
  label: string;
};

export function LegalSection({
  id,
  heading,
  children,
}: {
  id?: string;
  heading?: string;
  children: ReactNode;
}) {
  return (
    <section className={t('lgs8')}>
      {heading ? <h2 id={id}>{heading}</h2> : null}
      <div className={t('lgb8')}>{children}</div>
    </section>
  );
}

function LegalTableOfContents({ items }: { items: LegalTocItem[] }) {
  if (items.length === 0) return null;

  const list = (
    <ol className={t('lgo8')}>
      {items.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`}>{item.label}</a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav aria-label="תוכן עניינים" className={`legal-toc ${t('toc6 lgt8')}`}>
      <details className={t('lgm8')}>
        <summary>תוכן עניינים</summary>
        <div>{list}</div>
      </details>
      <div className={t('lgd8')}>
        <p className={t('hx4')}>תוכן עניינים</p>
        {list}
      </div>
    </nav>
  );
}

export default function LegalPageLayout({
  title,
  lastUpdated,
  toc,
  children,
  showBusinessDetails = false,
}: {
  title: string;
  lastUpdated?: string;
  toc: LegalTocItem[];
  children: ReactNode;
  showBusinessDetails?: boolean;
}) {
  return (
    <div className={`legal-page ${t('tpl')}`} dir="rtl">
      <header className={`legal-page-header ${t('ahz legal lgh8')}`}>
        <div className={t('w')}>
          <div className={t('tx')}>
            <Breadcrumbs />
            <h1>{title}</h1>
            {lastUpdated ? <p className={t('lgu8')}>{lastUpdated}</p> : null}
          </div>
        </div>
      </header>

      <div className={t('art legal lga8')}>
        <div className={t('w')}>
          <LegalTableOfContents items={toc} />
          <div className={t('prose6 lgc8')}>
            {children}

            <aside className={t('lgx8')} aria-label="צור קשר">
              <div className={t('lgxr8')}>
                <Link href="/contact" className={t('btn wh')}>
                  צור קשר
                </Link>
                <a href={BUSINESS_PHONE_HREF} className={t('lgph8')} dir="ltr">
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </div>
              {showBusinessDetails ? (
                <div className={t('lgbd8')}>
                  <BusinessDetails variant="page" />
                </div>
              ) : null}
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
