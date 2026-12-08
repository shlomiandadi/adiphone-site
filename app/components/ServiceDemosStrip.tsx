import Link from 'next/link';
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
    <section data-reveal aria-labelledby={headingId} className="px-4 py-16">
      {demos.map((demo) => (
        <script
          key={demo.slug}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioDemoVideoObject(demo)) }}
        />
      ))}
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h2 id={headingId} className="mb-3 text-3xl font-bold text-gray-900">
            {heading}
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">{intro}</p>
        </div>
        <PortfolioDemoGridIsland demos={demos} enableFilter={false} columns={4} />
        <p className="mt-6 text-center text-gray-600">
          <Link href="/portfolio" className="font-medium text-blue-700 underline">
            עוד דמואים בתיק העבודות
          </Link>
        </p>
      </div>
    </section>
  );
}
