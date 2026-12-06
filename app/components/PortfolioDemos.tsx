import { portfolioDemos, portfolioDemoVideoObjects } from '../../lib/portfolioDemos';
import PortfolioDemoPlayer from './PortfolioDemoPlayer';

export default function PortfolioDemos() {
  const schemas = portfolioDemoVideoObjects();
  const many = portfolioDemos.length > 1;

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

      <div
        className={
          many ? 'grid grid-cols-1 gap-8 md:grid-cols-2' : 'mx-auto max-w-4xl'
        }
      >
        {portfolioDemos.map((demo) => (
          <article
            key={demo.slug}
            className={
              many
                ? 'flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-lg'
                : 'flex flex-col overflow-hidden rounded-lg bg-white shadow-lg lg:flex-row'
            }
          >
            <div
              className={
                many
                  ? 'overflow-hidden border-b border-gray-200 bg-gray-100'
                  : 'overflow-hidden border-b border-gray-200 bg-gray-100 lg:w-1/2 lg:border-b-0 lg:border-e'
              }
            >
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

            <div className="flex flex-1 flex-col p-6 pb-24 md:pb-6">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold text-gray-900">{demo.business}</h3>
                <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                  {demo.industry}
                </span>
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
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
                className="mt-auto inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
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
