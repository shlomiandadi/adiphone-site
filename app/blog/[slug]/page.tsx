import React from 'react';
import Image from 'next/image';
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
import { isRedirectedBlogSlug } from '../../../lib/blogAliasMap';
import { getPostBySlug, getPublishedNavPosts, getPublishedPosts } from '../../../lib/posts';
import { adjacentBlogPosts } from '../../../lib/blogNav';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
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

const HERO_SIZES = '100vw';

const CV_FAQ_ITEM = 'auto 72px';
const CV_CTA = 'auto 520px';

const belowFoldStyle = (containIntrinsicSize: string): React.CSSProperties => ({
  contentVisibility: 'auto',
  containIntrinsicSize,
});

const BLOG_BELOW_FOLD_CSS = `.blog-post-article .faq-section .faq-item,.blog-post-article .faq-section .blog-faq-item,.blog-post-article .blog-faq-section .faq-item,.blog-post-article .blog-faq-section .blog-faq-item{content-visibility:auto;contain-intrinsic-size:${CV_FAQ_ITEM}}`;

const AEO_BLOG_SLUG = 'What-is-AEO-Answer-Engine-Optimization-and-Why-Does-It-Change';

const AEO_DIRECT_ANSWER =
  'AEO (Answer Engine Optimization), או אופטימיזציה למנועי תשובות, הוא קידום שמטרתו להופיע בתשובות של מנועי AI כמו ChatGPT, Gemini ו-Google AI Overviews. במקום להתחרות רק בדירוג בגוגל, העסק צריך להיות התשובה הישירה לשאלות הלקוחות. זה משלים SEO ו-GEO, ולא מחליף אותם.';

/**
 * AVIF q=50 held the same crop as the original on the cloud and SEO heroes
 * (edges and the small labels stayed intact), so this stays at 50 rather than 60.
 */
const SEO_AGENT_HERO_AVIF_QUALITY = 50;
const SEO_AGENT_HERO_WIDTHS = [640, 828, 1080, 1200];

/** Hero is full-bleed. Eager + high priority, and no fake srcset for hosts we cannot resize. */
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
    <main className="pt-24">
      <SetBreadcrumbLeaf title={post.title} />
      <PageBreadcrumbJsonLd pathname={`/blog/${post.slug}`} leafTitle={post.title} />
      {picture ? (
        <link rel="preconnect" href={SEO_AGENT_IMAGE_ORIGIN} crossOrigin="anonymous" />
      ) : null}
      <SeoAgentPageExtras path={`/blog/${post.slug}`} />
      <BlogPostSchema post={post} />
      <style dangerouslySetInnerHTML={{ __html: BLOG_BELOW_FOLD_CSS }} />
      {/* Hero Section */}
      <section className="blog-post-hero relative h-[500px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          {picture ? (
            <picture className="absolute inset-0">
              <source type="image/avif" srcSet={picture.avif.srcSet} sizes={picture.avif.sizes} />
              <img
                alt={post.title}
                className="absolute inset-0 h-full w-full object-cover"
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
            <img
              alt={post.title}
              className="absolute inset-0 h-full w-full object-cover"
              width={1600}
              height={900}
              {...heroImage}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-700" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-600/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <span
              className="inline-block bg-blue-500 text-white px-4 py-2 rounded-full text-sm mb-4"
              style={post.categoryColor ? { backgroundColor: post.categoryColor } : undefined}
            >
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {blogVisibleHeadline(post.slug, post.title)}
            </h1>
            <div className="flex items-center justify-center space-x-4">
              <span>{formatDate(post.createdAt)}</span>
              <span>•</span>
              <span>{Math.ceil(post.content.length / 1000)} דקות קריאה</span>
            </div>
          </div>
        </div>
      </section>
      {isAeoArticle ? (
        <section className="px-4 pb-4 pt-2">
          <div className="container mx-auto max-w-[42rem] text-right">
            <div className="rounded-xl border-r-4 border-blue-600 bg-blue-50 p-6">
              <h2 className="mb-3 text-2xl font-bold text-gray-900">מה זה AEO?</h2>
              <p className="text-lg leading-relaxed text-gray-800">{AEO_DIRECT_ANSWER}</p>
            </div>
            <aside className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-6 text-right">
              <p className="mb-2 text-sm font-medium text-blue-800">רוצים ליישם את זה בעסק?</p>
              <Link
                href="/services/aeo-geo"
                className="inline-flex items-center text-xl font-semibold text-blue-700 underline-offset-4 hover:text-blue-900 hover:underline"
              >
                שירותי AEO ו-GEO לעסקים
                <span className="mr-2" aria-hidden>
                  ←
                </span>
              </Link>
              <p className="mt-3 text-gray-700">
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
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-10 lg:flex-row-reverse">
              <div className="hidden lg:block lg:w-64 lg:flex-shrink-0">
                <BlogPostToc headings={prepared.takeawayHeadings} variant="desktop" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="mx-auto max-w-[42rem]">
                  <BlogPostToc headings={prepared.takeawayHeadings} variant="mobile" />
                  <BlogKeyTakeaways items={takeaways} />
                  {post.mainImage && (
                    <div className="mb-8">
                      <Image
                        src={post.mainImage}
                        alt={post.title}
                        width={800}
                        height={400}
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="h-auto w-full rounded-lg shadow-lg"
                        loading="lazy"
                        fetchPriority="low"
                        unoptimized={!isOptimizableImageUrl(post.mainImage)}
                      />
                    </div>
                  )}
                  <div
                    className="blog-post-article prose prose-lg dark:prose-invert max-w-none prose-img:max-w-full prose-img:h-auto prose-img:rounded-lg prose-img:shadow-lg prose-img:my-6 prose-img:mx-auto"
                    dangerouslySetInnerHTML={{ __html: prepared.html }}
                  />
                  <div className="mt-10">
                    <div style={belowFoldStyle(CV_CTA)}>
                      <ServiceCtaBanner serviceKey={override?.relatedService} />
                    </div>
                  </div>
                  <RelatedArticleLinks slug={post.slug} category={post.category} />
                  <RelatedServiceCTA slug={post.slug} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Navigation */}
      <BlogNavigation previousPost={previousPost} nextPost={nextPost} />
    </main>
  );
} 
