import Link from 'next/link';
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
    <section data-reveal aria-labelledby={headingId} className="px-4 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h2 id={headingId} className="mb-3 text-3xl font-bold text-gray-900">
            {heading}
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">{intro}</p>
        </div>
        <PortfolioDemoCard demo={demo} />
        <p className="mt-6 text-center text-gray-600">
          <Link href="/portfolio" className="font-medium text-blue-700 underline">
            עוד דמואים בתיק העבודות
          </Link>
        </p>
      </div>
    </section>
  );
}
