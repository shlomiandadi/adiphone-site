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
import BrandLogo from './BrandLogo';
import BusinessDetails from './BusinessDetails';
import { SocialIconLink } from './SocialLinks';

const DETAIL_ICON_IDS = {
  phone: 'phone',
  envelope: 'envelope',
  'map-marker': 'map-marker',
} as const;

function DetailRow({ link }: { link: FooterLinkView }) {
  const iconId = DETAIL_ICON_IDS[link.icon as keyof typeof DETAIL_ICON_IDS];
  const content = (
    <>
      {iconId ? (
        <svg className="ml-2 h-4 w-4 shrink-0" aria-hidden="true">
          <use href={`/images/tech-sprite.svg#${iconId}`} />
        </svg>
      ) : null}
      {link.url ? (
        <a
          href={link.url}
          className="hover:text-white transition-colors"
          aria-label={link.url.startsWith('mailto:') ? `שליחת דוא״ל אל ${link.title}` : undefined}
        >
          {link.title}
        </a>
      ) : (
        <span>{link.title}</span>
      )}
    </>
  );
  return <p className="flex items-center">{content}</p>;
}

function LinkColumn({ title, links, services }: { title: string; links: FooterLinkView[]; services?: boolean }) {
  return (
    <div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <ul className={services ? 'space-y-2 columns-1' : 'space-y-2'}>
        {links.map((link) => (
          <li key={link.id || `${link.title}-${link.url}`}>
            <Link href={link.url || '/'} prefetch={false} className="text-gray-400 hover:text-white transition-colors">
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
    <div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <div className="mt-8 space-y-2">
        {details.map((link) => (
          <DetailRow key={link.id || `${link.icon}-${link.title}`} link={link} />
        ))}
      </div>
      <nav aria-label="רשתות חברתיות" className="mt-4 flex flex-wrap items-center gap-1">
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
    <footer className="sc-ft bg-gray-900 text-white" data-cta-location="footer">
      <div className="sc-ft__talk">
        <p className="sc-ft__big" data-fold="talk">בואו נדבר</p>
        <Link href="/contact" prefetch={false} className="sc-ft__circ" data-magnetic data-cta="true">
          ייעוץ חינם
          <span aria-hidden="true">←</span>
        </Link>
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div>
            <Link href="/" prefetch={false} className="mb-4 inline-block">
              <BrandLogo height={40} loading="lazy" />
            </Link>
            <h3 className="text-xl font-bold mb-4">{data.name}</h3>
            <p className="text-gray-400">{data.description}</p>
          </div>
          {data.columns.map((column) =>
            column.kind === 'contact' ? (
              <ContactColumn key={column.id || column.title} title={column.title} links={column.links} />
            ) : (
              <LinkColumn
                key={column.id || column.title}
                title={column.title}
                links={column.links}
                services={column.kind === 'services'}
              />
            )
          )}
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>Top Webstack (טופ ווב סטאק)</p>
          <BusinessDetails variant="footer" />
          <p className="mt-4">{footerCopyrightLine(data.copyrightText)}</p>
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
