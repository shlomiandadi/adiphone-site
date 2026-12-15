import Link from 'next/link';
import type { BlogNavPost } from '../../lib/blogNav';
import { t } from '../t8/cx';

interface BlogNavigationProps {
  previousPost: BlogNavPost | null;
  nextPost: BlogNavPost | null;
}

export default function BlogNavigation({ previousPost, nextPost }: BlogNavigationProps) {
  if (!previousPost && !nextPost) {
    return null;
  }

  return (
    <nav className={t('zs mi bnv8')} aria-label="ניווט בין כתבות">
      <div className={t('w')}>
        <div className={t('bng8')}>
          {previousPost ? (
            <Link href={`/blog/${previousPost.slug}`} className={t('bnc8')}>
              <span className={t('bnl8')}><span aria-hidden="true">→ </span>הכתבה הקודמת</span>
              <h3>{previousPost.title}</h3>
              <span className={t('bnk8')}>{previousPost.category}</span>
            </Link>
          ) : (
            <div className={t('bnc8 bne8')}>
              <p>אין כתבה קודמת</p>
            </div>
          )}
          {nextPost ? (
            <Link href={`/blog/${nextPost.slug}`} className={t('bnc8 bnn8')}>
              <span className={t('bnl8')}>הכתבה הבאה<span aria-hidden="true"> ←</span></span>
              <h3>{nextPost.title}</h3>
              <span className={t('bnk8')}>{nextPost.category}</span>
            </Link>
          ) : (
            <div className={t('bnc8 bne8')}>
              <p>אין כתבה הבאה</p>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
