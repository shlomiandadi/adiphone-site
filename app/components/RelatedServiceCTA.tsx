import Link from 'next/link';
import { t } from '../t8/cx';
import { BLOG_META_OVERRIDES, SERVICE_CANONICALS } from '../../lib/seo';
import { CHATGPT_HUB_CALLOUT_SLUGS } from '../../lib/related-content';

const HUB_HREF = SERVICE_CANONICALS.chatgptBusinessHub;
const HUB_LABEL = 'הקמת עסק ב-ChatGPT Business Hub';

function ServiceAside({
  href,
  label,
  lead,
}: {
  href: string;
  label: string;
  lead: string;
}) {
  return (
    <aside
      className={t('rsc8')}
      style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 220px' }}
    >
      <p className={t('rsl8')}>{lead}</p>
      <p>
        המדריך הזה משלים את השירות שלנו. לעבודה מלאה מול צוות מומחים:
      </p>
      <Link
        href={href}
        className={t('btn wh')}
      >
        {label}
        <span aria-hidden>
          ←
        </span>
      </Link>
    </aside>
  );
}

export default function RelatedServiceCTA({ slug }: { slug: string }) {
  const override = BLOG_META_OVERRIDES[slug];
  const showHub =
    CHATGPT_HUB_CALLOUT_SLUGS.has(slug) && override?.relatedService !== HUB_HREF;

  if (!override && !showHub) return null;

  return (
    <>
      {override ? (
        <ServiceAside
          href={override.relatedService}
          label={override.relatedLabel}
          lead="מחפשים ליווי מקצועי?"
        />
      ) : null}
      {showHub ? (
        <ServiceAside
          href={HUB_HREF}
          label={HUB_LABEL}
          lead="רוצים שהעסק יופיע ב-ChatGPT?"
        />
      ) : null}
    </>
  );
}
