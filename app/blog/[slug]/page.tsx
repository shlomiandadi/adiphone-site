import React from 'react';
import Link from 'next/link';
import ReactDOM from 'react-dom';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import BlogPostSchema from '../../components/BlogPostSchema';
import BlogNavigation from '../../components/BlogNavigation';
import RelatedServiceCTA from '../../components/RelatedServiceCTA';
import RelatedArticleLinks from '../../components/RelatedArticleLinks';
import ServiceCtaBanner from '../../components/ServiceCtaBanner';
import BlogPostToc from '../../components/BlogPostToc';
import BlogKeyTakeaways from '../../components/BlogKeyTakeaways';
import { t } from '../../t8/cx';
import {
  applyHardcodedBlogMetadata,
  BLOG_META_OVERRIDES,
  blogVisibleHeadline,
  getSiteUrl,
  normalizeCanonicalUrl,
  resolveBlogOgImage,
} from '../../../lib/seo';
import { cleanupBlogHtml, extractAndStripAioSummary } from '../../../lib/blog-content-cleanup';
import { enhanceBlogHtml } from '../../../lib/blog-article-enhance';
import { BLOG_CODE_FAQS } from '../../../lib/code-faq';
import { isRedirectedBlogSlug } from '../../../lib/blogAliasMap';
import { getPostBySlug, getPublishedNavPosts, getPublishedPosts } from '../../../lib/posts';
import { adjacentBlogPosts } from '../../../lib/blogNav';
import { mergeSeoAgentMetadata, SeoAgentFaq, SeoAgentShortAnswer } from '@/seo-agent-apply';
import { SetBreadcrumbLeaf } from '../../components/BreadcrumbLeaf';
import PageBreadcrumbJsonLd from '../../components/PageBreadcrumbJsonLd';
import {
  isOptimizableImageUrl,
  isSeoAgentImage,
  optimizeContentImages,
  responsiveAttributes,
  SEO_AGENT_IMAGE_ORIGIN,
  type ResponsiveImageAttrs,
} from '../../../lib/responsiveImage';

/** Enable ISR: pages are cached and periodically regenerated instead of SSR per request. */
export const revalidate = 3600;

/** Pre-render published posts at build (when the DB is reachable); others render on demand. */
export async function generateStaticParams() {
  if (!process.env.DATABASE_URL) return [];
  try {
    const posts = await getPublishedPosts();
    return posts
      .filter((post) => !isRedirectedBlogSlug(post.slug))
      .map((post) => ({ slug: post.slug }));
  } catch (error) {
    console.error('generateStaticParams (blog) failed:', error);
    return [];
  }
}

/**
 * On-page H1 is `blogVisibleHeadline` (override metaTitle when set, otherwise Neon
 * `Post.title`). Both can carry a trailing " | Top Webstack"; the helper strips it.
 * <title> still uses metaTitle / Post.metaTitle.
 * Some DB-stored post bodies contain an extra <h1>; demote those to <h2>.
 */
function demoteContentHeadings(html: string): string {
  if (!html) return html;
  return html
    .replace(/<h1(\s[^>]*)?>/gi, '<h2$1>')
    .replace(/<\/h1>/gi, '</h2>');
}

const HERO_SIZES = '(max-width: 1199px) 100vw, 640px';

const CV_FAQ_ITEM = 'auto 72px';
const CV_CTA = 'auto 520px';

const belowFoldStyle = (containIntrinsicSize: string): React.CSSProperties => ({
  contentVisibility: 'auto',
  containIntrinsicSize,
});

const BLOG_BELOW_FOLD_CSS = `.blog-post-article .faq-section .faq-item,.blog-post-article .faq-section .blog-faq-item,.blog-post-article .blog-faq-section .faq-item,.blog-post-article .blog-faq-section .blog-faq-item{content-visibility:auto;contain-intrinsic-size:${CV_FAQ_ITEM}}`;

/** The article's own JSON-LD (stored, or added in code) already carries a FAQPage. */
const articleHasFaqSchema = (slug: string, schemaMarkup?: string | null) =>
  Boolean(schemaMarkup?.includes('FAQPage') || BLOG_CODE_FAQS[slug]?.length);

const AEO_BLOG_SLUG = 'What-is-AEO-Answer-Engine-Optimization-and-Why-Does-It-Change';

const AEO_DIRECT_ANSWER =
  'AEO (Answer Engine Optimization), או אופטימיזציה למנועי תשובות, הוא קידום שמטרתו להופיע בתשובות של מנועי AI כמו ChatGPT, Gemini ו-Google AI Overviews. במקום להתחרות רק בדירוג בגוגל, העסק צריך להיות התשובה הישירה לשאלות הלקוחות. זה משלים SEO ו-GEO, ולא מחליף אותם.';

/**
 * AVIF q=50 held the same crop as the original on the cloud and SEO heroes
 * (edges and the small labels stayed intact), so this stays at 50 rather than 60.
 */
const SEO_AGENT_HERO_AVIF_QUALITY = 50;
const SEO_AGENT_HERO_WIDTHS = [640, 828, 1080, 1200];

/** Hero image sits beside the headline (8.1). Eager + high priority, and no fake srcset for hosts we cannot resize. */
function blogHeroImage(src: string): ResponsiveImageAttrs {
  if (!isOptimizableImageUrl(src)) {
    return {
      src,
      loading: 'eager',
      fetchPriority: 'high',
      // auto, not async: async defers decode and holds the hero out of the first paint.
      decoding: 'auto',
    };
  }
  return responsiveAttributes(src, {
    sizes: HERO_SIZES,
    widths: [640, 750, 828, 1080, 1200, 1600],
    priority: true,
  });
}

function seoAgentHeroPicture(src: string) {
  const shared = {
    sizes: HERO_SIZES,
    widths: SEO_AGENT_HERO_WIDTHS,
    priority: true as const,
  };
  return {
    avif: responsiveAttributes(src, { ...shared, quality: SEO_AGENT_HERO_AVIF_QUALITY, format: 'avif' }),
    webp: responsiveAttributes(src, { ...shared, quality: 75, format: 'webp' }),
  };
}

function preconnectSeoAgent() {
  const preconnect = (ReactDOM as unknown as {
    preconnect?: (
      href: string,
      options?: { crossOrigin?: '' | 'anonymous' | 'use-credentials' }
    ) => void;
  }).preconnect;
  if (typeof preconnect !== 'function') return;
  // <img> is no-cors, so this is the connection the hero actually reuses.
  preconnect(SEO_AGENT_IMAGE_ORIGIN);
  preconnect(SEO_AGENT_IMAGE_ORIGIN, { crossOrigin: 'anonymous' });
}

function preloadHero(image: ResponsiveImageAttrs, type?: string) {
  const preload = (ReactDOM as unknown as {
    preload?: (
      href: string,
      options: {
        as: 'image';
        fetchPriority?: 'high';
        imageSrcSet?: string;
        imageSizes?: string;
        type?: string;
      }
    ) => void;
  }).preload;
  if (typeof preload !== 'function') return;
  preload(image.src, {
    as: 'image',
    fetchPriority: 'high',
    imageSrcSet: image.srcSet,
    imageSizes: image.sizes,
    type,
  });
}

interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  mainImage: string;
  category: string;
  createdAt: string;
  tags: string[];
  slug: string;
  published: boolean;
  authorName: string;
  authorEmail: string;
  views: number;
  likes: number;
  metaTitle: string;
  metaDesc: string;
  updatedAt: string;
  articleStyles?: string | null;
  schemaMarkup?: string | null;
  canonicalUrl?: string | null;
  ogImage?: string | null;
  robots?: string | null;
  categoryColor?: string | null;
}

async function getBlogPost(slug: string) {
  try {
    const post = await getPostBySlug(slug);
    if (!post || !post.published) {
      return null;
    }
    const categoryName = typeof post.category === 'string'
      ? post.category
      : post.category?.name || '';
    const categoryColor = typeof post.category === 'object' && post.category
      ? post.category.color
      : null;
    const tagNames = [
      ...(Array.isArray(post.tags) ? post.tags : []),
      ...((post as any).postTags || []).map((item: { tag?: { name?: string } }) => item.tag?.name).filter(Boolean),
    ];
    return {
      ...post,
      category: categoryName,
      categoryColor,
      tags: Array.from(new Set(tagNames)),
      createdAt: post.createdAt.toISOString(),
      updatedAt: post.updatedAt.toISOString(),
    } as any;
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  if (isRedirectedBlogSlug(params.slug)) {
    return { title: 'פוסט לא נמצא | Top Webstack' };
  }
  const post = await getBlogPost(params.slug);
  
  if (!post) {
    return {
      title: 'פוסט לא נמצא | Top Webstack',
      description: 'הפוסט שחיפשת לא נמצא',
    };
  }

  const siteUrl = getSiteUrl();
  const override = BLOG_META_OVERRIDES[post.slug];
  const title = override?.metaTitle || post.metaTitle || post.title;
  const description = override?.metaDesc || post.metaDesc || post.excerpt;
  const canonical = normalizeCanonicalUrl(
    post.canonicalUrl,
    `${siteUrl}/blog/${post.slug}`
  );

  const ogImage = resolveBlogOgImage(post);
  const metadata = await mergeSeoAgentMetadata(`/blog/${post.slug}`, {
    title: title.includes(' | Top Webstack') ? { absolute: title } : title,
    description,
    keywords: post.tags
      ?.map((tag: string) => (/^top[\s-]*webstac?k$/i.test(tag.trim()) ? 'Top Webstack' : tag))
      .join(', '),
    authors: [{ name: post.authorName }],
    robots: post.robots || undefined,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url: canonical,
      publishedTime: post.createdAt,
      modifiedTime: post.updatedAt,
      authors: [post.authorName],
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
  });
  // Next metadata has no first-class preconnect field; the page also emits
  // <link rel="preconnect"> so App Router hoists it into <head>.
  return applyHardcodedBlogMetadata(post.slug, metadata);
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  if (isRedirectedBlogSlug(params.slug)) {
    notFound();
  }
  const post = await getBlogPost(params.slug);

  if (!post) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('he-IL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const picture = post.mainImage && isSeoAgentImage(post.mainImage)
    ? seoAgentHeroPicture(post.mainImage)
    : null;
  const heroImage = !picture && post.mainImage ? blogHeroImage(post.mainImage) : null;
  if (picture) {
    preconnectSeoAgent();
    preloadHero(picture.avif, 'image/avif');
  } else if (heroImage) {
    preloadHero(heroImage);
  }
  const { previousPost, nextPost } = adjacentBlogPosts(await getPublishedNavPosts(), post.slug);
  const { html: contentWithoutSummary, takeaways } = extractAndStripAioSummary(post.content);
  const prepared = enhanceBlogHtml(
    optimizeContentImages(demoteContentHeadings(cleanupBlogHtml(contentWithoutSummary, post.slug)))
  );
  const override = BLOG_META_OVERRIDES[post.slug];
  const isAeoArticle = post.slug === AEO_BLOG_SLUG;

  return (
    <main className={t('tpl post8')}>
      <SetBreadcrumbLeaf title={post.title} />
      <PageBreadcrumbJsonLd pathname={`/blog/${post.slug}`} leafTitle={post.title} />
      {picture ? (
        <link rel="preconnect" href={SEO_AGENT_IMAGE_ORIGIN} crossOrigin="anonymous" />
      ) : null}
      <BlogPostSchema post={post} />
      <style dangerouslySetInnerHTML={{ __html: BLOG_BELOW_FOLD_CSS }} />
      {/* Hero Section */}
      <section className={`blog-post-hero ${t('ahz8')}`}>
        <div className={t('w')}>
          <div className={t('tx')}>
            <span
              className={t('cat8')}
              style={post.categoryColor ? { backgroundColor: post.categoryColor } : undefined}
            >
              {post.category}
            </span>
            <h1>{blogVisibleHeadline(post.slug, post.title)}</h1>
            <div className={t('meta8')}>
              <span>{formatDate(post.createdAt)}</span>
              <span aria-hidden="true">•</span>
              <span>{Math.ceil(post.content.length / 1000)} דקות קריאה</span>
            </div>
          </div>
          <div className={t('hm8')}>
            {picture ? (
              <picture>
                <source type="image/avif" srcSet={picture.avif.srcSet} sizes={picture.avif.sizes} />
                <img
                  alt={post.title}
                  src={picture.webp.src}
                  srcSet={picture.webp.srcSet}
                  sizes={picture.webp.sizes}
                  width={1600}
                  height={900}
                  loading={picture.webp.loading}
                  fetchPriority={picture.webp.fetchPriority}
                  decoding={picture.webp.decoding}
                />
              </picture>
            ) : heroImage ? (
              <img alt={post.title} width={1600} height={900} {...heroImage} />
            ) : (
              <div className={t('hmf8')} aria-hidden="true" />
            )}
          </div>
        </div>
      </section>
      {isAeoArticle ? (
        <section className={t('aeo8')}>
          <div className={t('w')}>
            <div className={t('aeb8')}>
              <h2>מה זה AEO?</h2>
              <p>{AEO_DIRECT_ANSWER}</p>
            </div>
            <aside className={t('aes8')}>
              <p className={t('ael8')}>רוצים ליישם את זה בעסק?</p>
              <Link href="/services/aeo-geo" className={t('aea8')}>
                שירותי AEO ו-GEO לעסקים
                <span aria-hidden> ←</span>
              </Link>
              <p>
                ליווי מקצועי להופעה בתשובות של ChatGPT, Gemini ו-Google AI Overviews – לצד SEO קלאסי.
              </p>
            </aside>
          </div>
        </section>
      ) : null}
      {post.articleStyles && (
        <style dangerouslySetInnerHTML={{ __html: post.articleStyles }} />
      )}

      {/* Content Section */}
      <section className={t('pst8')}>
        <div className={t('w pgr8')}>
          <div className={t('ptc8')}>
            <BlogPostToc headings={prepared.takeawayHeadings} variant="desktop" />
          </div>
          <div className={t('pbd8')}>
            <BlogPostToc headings={prepared.takeawayHeadings} variant="mobile" />
            <SeoAgentShortAnswer path={`/blog/${post.slug}`} />
            <BlogKeyTakeaways items={takeaways} />
            <div
              className="blog-post-article prose prose-lg max-w-none prose-img:max-w-full prose-img:h-auto prose-img:rounded-lg prose-img:my-6 prose-img:mx-auto"
              dangerouslySetInnerHTML={{ __html: prepared.html }}
            />
            <SeoAgentFaq
              path={`/blog/${post.slug}`}
              articleHtml={prepared.html}
              articleHasFaqSchema={articleHasFaqSchema(post.slug, post.schemaMarkup)}
            />
            <RelatedArticleLinks slug={post.slug} category={post.category} />
            <RelatedServiceCTA slug={post.slug} />
          </div>
        </div>
      </section>

      <div style={belowFoldStyle(CV_CTA)}>
        <ServiceCtaBanner serviceKey={override?.relatedService} />
      </div>

      {/* Blog Navigation */}
      <BlogNavigation previousPost={previousPost} nextPost={nextPost} />
    </main>
  );
} 
