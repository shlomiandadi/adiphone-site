import Link from 'next/link';
import { getPortfolioDemo, portfolioDemoVideoObject } from '../../lib/portfolioDemos';
import PortfolioDemoCard from './PortfolioDemoCard';

export default function LandingPageDemoExample() {
  const demo = getPortfolioDemo('landing');
  if (!demo) return null;

  const schema = portfolioDemoVideoObject(demo);

  return (
    <section data-reveal aria-labelledby="landing-demo-heading" className="px-4 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h2 id="landing-demo-heading" className="mb-3 text-3xl font-bold text-gray-900">
            דוגמה לדף נחיתה שבנינו
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            דף נחיתה חי עם מסר אחד, טופס לידים לדמו, ומצלמה שעולה על קיר טיפוס לאורך ההרשמה.
          </p>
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
