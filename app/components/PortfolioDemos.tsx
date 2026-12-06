import { portfolioDemos, portfolioDemoVideoObjects } from '../../lib/portfolioDemos';
import PortfolioDemoPlayer from './PortfolioDemoPlayer';

export default function PortfolioDemos() {
  const schemas = portfolioDemoVideoObjects();

  return (
    <section aria-labelledby="portfolio-demos-heading" className="max-w-6xl mx-auto px-4 pt-12 pb-4">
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {portfolioDemos.map((demo) => (
          <article
            key={demo.slug}
            className="flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-lg"
          >
            <div className="overflow-hidden border-b border-gray-200 bg-gray-100">
              <div className="flex items-center gap-1.5 px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" aria-hidden />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" aria-hidden />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" aria-hidden />
                <span className="mr-auto max-w-[70%] truncate rounded bg-white px-2 py-0.5 text-[11px] text-gray-400">
                  {new URL(demo.liveUrl).host}
                </span>
              </div>
              <PortfolioDemoPlayer demo={demo} />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold text-gray-900">{demo.business}</h3>
                <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                  {demo.industry}
                </span>
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  אתר דמו
                </span>
              </div>
              <p className="mb-4 text-sm text-gray-600">{demo.description}</p>
              <ul className="mb-5 flex flex-wrap gap-2">
                {demo.services.map((service) => (
                  <li
                    key={service}
                    className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700"
                  >
                    {service}
                  </li>
                ))}
              </ul>
              <a
                href={demo.liveUrl}
                target="_blank"
                rel="noopener"
                className="mt-auto inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
              >
                לצפייה באתר החי
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
