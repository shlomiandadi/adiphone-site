import {
  featuredPortfolioDemos,
  gridPortfolioDemos,
  portfolioDemoVideoObjects,
} from '../../lib/portfolioDemos';
import PortfolioDemoCard from './PortfolioDemoCard';
import PortfolioDemoGridIsland from './PortfolioDemoGridIsland';

export default function PortfolioDemos() {
  const schemas = portfolioDemoVideoObjects();
  const featured = featuredPortfolioDemos();
  const grid = gridPortfolioDemos();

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
          דמואים חיים ודוגמאות עבודה שבנינו. העסקים בדיוניים — לא לקוחות אמיתיים. צפו בסרטון, ואז היכנסו לאתר הדמו.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {featured.map((demo, index) => (
          <PortfolioDemoCard key={demo.slug} demo={demo} reverse={index % 2 === 1} />
        ))}
      </div>

      <div className="mt-16">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">עוד דוגמאות עבודה</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            רשת אתרי דמו נוספים. הסרטון נטען רק אחרי לחיצה על «צפו בדמו».
          </p>
        </div>
        <PortfolioDemoGridIsland demos={grid} />
      </div>
    </section>
  );
}
