import {
  featuredPortfolioDemos,
  gridPortfolioDemos,
  portfolioDemoVideoObjects,
} from '../../lib/portfolioDemos';
import PortfolioDemoCard from './PortfolioDemoCard';
import PortfolioDemoGridIsland from './PortfolioDemoGridIsland';
import { t } from '../t8/cx';
import { Band, BandHead } from '../t8/inner';

export default function PortfolioDemos() {
  const schemas = portfolioDemoVideoObjects();
  const featured = featuredPortfolioDemos();
  const grid = gridPortfolioDemos();

  return (
    <>
      <Band tone="mi" labelledBy="portfolio-demos-heading">
        {schemas.map((schema) => (
          <script
            key={String(schema.contentUrl)}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <BandHead
          index={1}
          id="portfolio-demos-heading"
          title="אתרים בתנועה – סרטוני הדגמה"
          side="דמואים חיים ודוגמאות עבודה שבנינו. העסקים בדיוניים — לא לקוחות אמיתיים. צפו בסרטון, ואז היכנסו לאתר הדמו."
        />
        <div className={t('pdf8')}>
          {featured.map((demo, index) => (
            <PortfolioDemoCard key={demo.slug} demo={demo} reverse={index % 2 === 1} />
          ))}
        </div>
      </Band>

      <Band tone="wt">
        <BandHead index={2} title="עוד דוגמאות עבודה" side="רשת אתרי דמו נוספים. הסרטון נטען רק אחרי לחיצה על «צפו בדמו»." />
        <PortfolioDemoGridIsland demos={grid} />
      </Band>
    </>
  );
}
