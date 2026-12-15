'use client';

import Link from 'next/link';
import {
  footerCopyrightLine,
  HARDCODED_FOOTER,
  withRequiredContactEmails,
  withRequiredFaqLink,
  withRequiredCheckLink,
  withRequiredServiceLinks,
  withRequiredSocialLinks,
  withServiceAreaColumn,
  type FooterLinkView,
  type FooterView,
} from '../../lib/cms/footerData';
import { isPublishedSocialIcon, SOCIAL_LABELS, type SocialNetworkId } from '../../lib/social';
import { isolateLatinPhrases } from '../../lib/bidi';
import { t } from '../t8/cx';
import BusinessDetails from './BusinessDetails';
import { SocialIconLink } from './SocialLinks';

const DETAIL_ICON_IDS = {
  phone: 'phone',
  envelope: 'envelope',
  'map-marker': 'map-marker',
} as const;

function DetailRow({ link }: { link: FooterLinkView }) {
  const iconId = DETAIL_ICON_IDS[link.icon as keyof typeof DETAIL_ICON_IDS];
  return (
    <li className={t('fd')}>
      {iconId ? (
        <svg aria-hidden="true">
          <use href={`/images/tech-sprite.svg#${iconId}`} />
        </svg>
      ) : null}
      {link.url ? (
        <a
          href={link.url}
          aria-label={link.url.startsWith('mailto:') ? `שליחת דוא״ל אל ${link.title}` : undefined}
          dir={link.icon === 'phone' ? 'ltr' : undefined}
        >
          {link.title}
        </a>
      ) : (
        <span>{link.title}</span>
      )}
    </li>
  );
}

function LinkColumn({ title, links }: { title: string; links: FooterLinkView[] }) {
  return (
    <div className={t('cl')}>
      <h3 className={t('hx4')}>{title}</h3>
      <ul>
        {links.map((link) => (
          <li key={link.id || `${link.title}-${link.url}`}>
            <Link href={link.url || '/'} prefetch={false}>
              {isolateLatinPhrases(link.title)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactColumn({ title, links }: { title: string; links: FooterLinkView[] }) {
  const details = links.filter((link) => !link.icon || link.icon in DETAIL_ICON_IDS);
  const socials = links.filter(
    (link) => link.icon && link.icon in SOCIAL_LABELS && isPublishedSocialIcon(link.icon)
  );
  return (
    <div className={t('cl')}>
      <h3 className={t('hx4')}>{title}</h3>
      <ul>
        {details.map((link) => (
          <DetailRow key={link.id || `${link.icon}-${link.title}`} link={link} />
        ))}
      </ul>
      <nav aria-label="רשתות חברתיות" className={t('soc')}>
        {socials.map((link) => {
          const icon = link.icon as SocialNetworkId;
          const label = SOCIAL_LABELS[icon] || link.title;
          return (
            <SocialIconLink
              key={link.id || icon || link.title}
              name={icon}
              href={link.url || ''}
              label={label}
              variant="footer"
            />
          );
        })}
      </nav>
    </div>
  );
}

function FooterMarkup({ data }: { data: FooterView }) {
  return (
    <footer className={t('ft pg')} data-cta-location="footer">
      <div className={t('light')} aria-hidden="true" />
      <div className={t('w')}>
        <div className={t('talk')}>
          <p className={t('big')}>בואו נדבר</p>
          <Link href="/contact" prefetch={false} className={t('circ mag')} data-cta="true">
            ייעוץ חינם
            <span className={t('ar')} aria-hidden="true">←</span>
          </Link>
        </div>
        <div className={t('ftop')}>
          <div className={t('brand')}>
            <Link href="/" prefetch={false} aria-label="Top Webstack, לעמוד הבית">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-horizontal-transparent.svg" alt="Top Webstack" width={174} height={38} loading="lazy" />
            </Link>
            <p className={t('hx4 nm')}>{data.name}</p>
            <p>{data.description}</p>
          </div>
          {data.columns.map((column) =>
            column.kind === 'contact' ? (
              <ContactColumn key={column.id || column.title} title={column.title} links={column.links} />
            ) : (
              <LinkColumn key={column.id || column.title} title={column.title} links={column.links} />
            )
          )}
        </div>
        <div className={t('fbot')}>
          <div>
            <span>Top Webstack (טופ ווב סטאק)</span> <span>{footerCopyrightLine(data.copyrightText)}</span>
          </div>
          <div className={t('bd')}>
            <BusinessDetails variant="footer" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function withDataDeletion(data: FooterView): FooterView {
  return {
    ...data,
    columns: data.columns.map((column) => {
      if (column.links.some((link) => link.url === '/data-deletion')) return column;
      const index = column.links.findIndex((link) => link.url === '/privacy-policy');
      if (index < 0) return column;
      const links = [...column.links];
      links.splice(index + 1, 0, { title: 'מחיקת נתונים', url: '/data-deletion' });
      return { ...column, links };
    }),
  };
}

function withTerms(data: FooterView): FooterView {
  return {
    ...data,
    columns: data.columns.map((column) => {
      if (column.links.some((link) => link.url === '/terms')) return column;
      const afterDeletion = column.links.findIndex((link) => link.url === '/data-deletion');
      const afterPrivacy = column.links.findIndex((link) => link.url === '/privacy-policy');
      const index = afterDeletion >= 0 ? afterDeletion : afterPrivacy;
      if (index < 0) return column;
      const links = [...column.links];
      links.splice(index + 1, 0, { title: 'תנאי שימוש', url: '/terms' });
      return { ...column, links };
    }),
  };
}

export default function Footer({ cmsFooter }: { cmsFooter?: FooterView | null }) {
  return (
    <FooterMarkup
      data={withRequiredContactEmails(
        withRequiredSocialLinks(
          withRequiredCheckLink(
            withRequiredFaqLink(
              withRequiredServiceLinks(
                withServiceAreaColumn(withTerms(withDataDeletion(cmsFooter || HARDCODED_FOOTER)))
              )
            )
          )
        )
      )}
    />
  );
}
