import { portfolioDemos, portfolioDemoVideoObjects } from '../../lib/portfolioDemos';
import PortfolioDemoCard from './PortfolioDemoCard';

export default function PortfolioDemos() {
  const schemas = portfolioDemoVideoObjects();

  return (
    <section aria-labelledby="portfolio-demos-heading" className="max-w-6xl mx-auto px-4 pt-12 pb-8">
      {schemas.map((schema) => (
        <script
          key={String(schema.contentUrl)}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="mb-8 text-center">
        <h2 id="portfolio-demos-heading" className="text-3xl font-bold text-gray-900 mb-3">
          אתרים בתנועה – סרטוני הדגמה
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          דמואים חיים של אתרים שבנינו. צפו בתנועה, ואז היכנסו לאתר המלא.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {portfolioDemos.map((demo, index) => (
          <PortfolioDemoCard key={demo.slug} demo={demo} reverse={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
