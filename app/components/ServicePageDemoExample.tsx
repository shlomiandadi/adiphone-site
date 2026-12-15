import Link from 'next/link';
import { t } from '../t8/cx';
import { BandHead } from '../t8/inner';
import { getPortfolioDemo, portfolioDemoVideoObject } from '../../lib/portfolioDemos';
import PortfolioDemoCard from './PortfolioDemoCard';

export default function ServicePageDemoExample({
  slug,
  heading,
  intro,
  headingId,
}: {
  slug: string;
  heading: string;
  intro: string;
  headingId: string;
}) {
  const demo = getPortfolioDemo(slug);
  if (!demo) return null;

  const schema = portfolioDemoVideoObject(demo);

  return (
    <section aria-labelledby={headingId} className={t('zs dk demo8')}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className={t('w')}>
        <BandHead id={headingId} title={heading} side={intro} />
        <PortfolioDemoCard demo={demo} />
        <p className={t('more8')}>
          <Link href="/portfolio" className={t('btn o')}>
            עוד דמואים בתיק העבודות
          </Link>
        </p>
      </div>
    </section>
  );
}
