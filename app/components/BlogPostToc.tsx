import type { BlogHeading } from '../../lib/blog-article-enhance';
import { t } from '../t8/cx';

function TocList({ headings }: { headings: BlogHeading[] }) {
  return (
    <nav aria-label="תוכן עניינים">
      <ul className={t('btl8')}>
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={heading.level > 2 ? t('sub8') : undefined}
              style={{ paddingInlineStart: `${(heading.level - 2) * 14 + 14}px` }}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function BlogPostToc({
  headings,
  variant = 'all',
}: {
  headings: BlogHeading[];
  variant?: 'mobile' | 'desktop' | 'all';
}) {
  if (headings.length === 0) return null;

  const mobile = variant === 'mobile' || variant === 'all';
  const desktop = variant === 'desktop' || variant === 'all';

  return (
    <>
      {mobile ? (
        <details className={`blog-toc-mobile ${t('btm8')}`}>
          <summary>
            <span>תוכן עניינים</span>
            <span className={`blog-toc-chevron ${t('chv8')}`} aria-hidden>
              ▾
            </span>
          </summary>
          <div className={t('btb8')}>
            <TocList headings={headings} />
          </div>
        </details>
      ) : null}

      {desktop ? (
        <aside className={`blog-toc-desktop ${t('btd8')}`}>
          <div className={t('bts8')}>
            <p className={t('btt8')}>
              תוכן עניינים
            </p>
            <div className={t('btx8')}>
              <TocList headings={headings} />
            </div>
          </div>
        </aside>
      ) : null}
    </>
  );
}
