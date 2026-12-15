import Link from 'next/link';
import { t } from '../t8/cx';
import { BandHead } from '../t8/inner';
import {
  getPortfolioDemosBySlugs,
  portfolioDemoVideoObject,
} from '../../lib/portfolioDemos';
import PortfolioDemoGridIsland from './PortfolioDemoGridIsland';

export default function ServiceDemosStrip({
  slugs,
  headingId,
  heading,
  intro,
}: {
  slugs: readonly string[];
  headingId: string;
  heading: string;
  intro: string;
}) {
  const demos = getPortfolioDemosBySlugs(slugs);
  if (demos.length === 0) return null;

  return (
    <section aria-labelledby={headingId} className={t('zs nv demo8')}>
      {demos.map((demo) => (
        <script
          key={demo.slug}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioDemoVideoObject(demo)) }}
        />
      ))}
      <div className={t('w')}>
        <BandHead id={headingId} title={heading} side={intro} />
        <PortfolioDemoGridIsland demos={demos} enableFilter={false} columns={4} />
        <p className={t('more8')}>
          <Link href="/portfolio" className={t('btn o')}>
            עוד דמואים בתיק העבודות
          </Link>
        </p>
      </div>
    </section>
  );
}
