import Link from 'next/link';
import { t } from '../t8/cx';
import { relatedArticleLinks } from '../../lib/related-content';

export default function RelatedArticleLinks({ slug, category }: { slug: string; category?: string }) {
  const links = relatedArticleLinks(slug, category);
  if (links.length === 0) return null;

  return (
    <aside
      className={t('ral8')}
      style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 220px' }}
    >
      <p className={t('rah8')}>עוד באתר</p>
      <ul>
        {links.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
