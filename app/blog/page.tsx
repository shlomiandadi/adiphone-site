import Link from 'next/link';
import BlogCard from '../components/BlogCard';
import Hero3D from '../components/hero3d/Hero3D';
import BlogSchema from '../components/BlogSchema';
import BlogNewsletterForm from '../components/BlogNewsletterForm';
import { t } from '../t8/cx';
import { BlogStage } from '../components/hero3d/stages';
import { Band } from '../t8/inner';
import { BLOG_POSTS_PER_PAGE, getPublishedPostsPage } from '../../lib/posts';

export const revalidate = 3600;

function getPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | 'ellipsis')[] = [1];
  if (current > 3) pages.push('ellipsis');

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);

  if (current < total - 2) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

function blogHref(page: number): string {
  return page <= 1 ? '/blog' : `/blog?page=${page}`;
}

function mapPost(post: Awaited<ReturnType<typeof getPublishedPostsPage>>['posts'][number]) {
  return {
    id: post.id,
    title: post.title,
    excerpt: post.excerpt,
    mainImage: post.mainImage,
    category: post.category?.name || 'כללי',
    categoryColor: post.category?.color || null,
    createdAt: post.createdAt.toISOString(),
    tags: post.tags,
    slug: post.slug,
    published: post.published,
    authorName: post.authorName || 'שלומי',
    authorEmail: post.authorEmail || '',
    views: post.views,
    likes: post.likes,
    metaTitle: post.metaTitle,
    metaDesc: post.metaDesc,
    updatedAt: post.updatedAt.toISOString(),
  };
}

export default async function Blog({
  searchParams,
}: {
  searchParams?: { page?: string };
}) {
  const requestedPage = Math.max(1, parseInt(searchParams?.page || '1', 10) || 1);
  let posts: ReturnType<typeof mapPost>[] = [];
  let pagination = {
    page: requestedPage,
    limit: BLOG_POSTS_PER_PAGE,
    total: 0,
    pages: 1,
  };

  try {
    const result = await getPublishedPostsPage(requestedPage, BLOG_POSTS_PER_PAGE);
    posts = result.posts.map(mapPost);
    pagination = result.pagination;
  } catch (error) {
    console.error('Error loading published blog posts:', error);
  }

  const pageNumbers = getPageNumbers(pagination.page, pagination.pages);
  const showPagination = pagination.pages > 1 && pagination.total > 0;
  const fromPost = pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
  const toPost = Math.min(pagination.page * pagination.limit, pagination.total);

  return (
    <div className={t('tpl')}>
      <BlogSchema posts={posts} />
      <Hero3D
        theme="blog"
        title="בלוג"
        subtitle="טיפים, מדריכים ועדכונים מהעולם הדיגיטלי"
        align="center"
        ctas={[{ href: '#blog-posts', label: 'למאמרים' }]}
        stage={<BlogStage posts={posts} />}
        marquee={Array.from(new Set(posts.map((p) => p.category))).slice(0, 7)}
      />

      <Band tone="wt" sheet id="blog-posts">
        <Link href="/blog/kama-oleh-bniyat-atar-2026" className={t('feat6 ft8 rz')}>
          <div className={t('tx')}>
            <p className={t('fb8')}>מדריך מעודכן ל-2026</p>
            <h2>כמה עולה בניית אתר ב-2026</h2>
            <p className={t('lead')}>
              טבלת מחירים לדף נחיתה, אתר תדמית, חנות ומערכת – לפי המחירון באתר, בלי מספרים סותרים.
            </p>
          </div>
          <span className={t('go')} aria-hidden="true">←</span>
        </Link>
        <p className={t('bl8')}>
          לעבודת בניית האתר עצמה:{' '}
          <Link href="/services/web-development">בניית אתרים</Link>
          {' '}ו{' '}
          <Link href="/services/web-development">בניית אתר תדמית</Link>
          .
        </p>
        {posts.length === 0 ? (
          <div className={t('emp8')}>
            <h2>אין פוסטים זמינים כרגע</h2>
            <p>בקרוב נוסיף תוכן מעניין לבלוג שלנו</p>
          </div>
        ) : (
          <>
            <p className={t('cnt8')}>
              מציג {fromPost}–{toPost} מתוך {pagination.total} מאמרים
            </p>
            <div className={t('mg7 bg8')}>
              {posts.map((post, i) => (
                <BlogCard key={post.id} post={post} index={i} />
              ))}
            </div>
            {showPagination && (
              <nav className={t('pg8')} aria-label="ניווט בין עמודי הבלוג">
                {pagination.page > 1 ? (
                  <Link href={blogHref(pagination.page - 1)}>הקודם</Link>
                ) : (
                  <span className={t('dis8')}>הקודם</span>
                )}
                {pageNumbers.map((item, index) =>
                  item === 'ellipsis' ? (
                    <span key={`ellipsis-${index}`} className={t('el8')} aria-hidden="true">
                      …
                    </span>
                  ) : (
                    <Link
                      key={item}
                      href={blogHref(item)}
                      aria-current={item === pagination.page ? 'page' : undefined}
                      className={item === pagination.page ? t('on8') : undefined}
                    >
                      {item}
                    </Link>
                  )
                )}
                {pagination.page < pagination.pages ? (
                  <Link href={blogHref(pagination.page + 1)}>הבא</Link>
                ) : (
                  <span className={t('dis8')}>הבא</span>
                )}
              </nav>
            )}
          </>
        )}
        <BlogNewsletterForm />
      </Band>
    </div>
  );
}
