import { PrismaClient } from '@prisma/client';
import { decodeTagParam, hyphenatedTagSlug } from './blogTagUrl';
import { REDIRECTED_BLOG_SLUGS } from './blogAliasMap';
import type { BlogNavPost } from './blogNav';
import {
  BLOG_CACHE_TAG,
  CONTENT_REVALIDATE_SECONDS,
  POST_LIST_SELECT,
  contentCache,
  reviveDates,
} from './contentCache';

const prisma = new PrismaClient();

export const BLOG_POSTS_PER_PAGE = 6;

const publishedVisibleWhere = {
  published: true as const,
  slug: { notIn: REDIRECTED_BLOG_SLUGS },
};

const getPublishedPostSlugsUncached = contentCache(
  'published-post-slugs',
  [BLOG_CACHE_TAG],
  async (limit?: number) => {
    return prisma.post.findMany({
      where: publishedVisibleWhere,
      orderBy: { createdAt: 'desc' },
      take: limit,
      select: { slug: true },
    });
  }
);

export async function getPublishedPosts({ limit }: { limit?: number } = {}): Promise<{ slug: string }[]> {
  return getPublishedPostSlugsUncached(limit);
}

const NAV_POST_LIMIT = 100;

const getPublishedNavPostsCached = contentCache(
  'published-nav-posts',
  [BLOG_CACHE_TAG],
  async () => {
    return prisma.post.findMany({
      where: publishedVisibleWhere,
      orderBy: { createdAt: 'desc' },
      take: NAV_POST_LIMIT,
      select: {
        title: true,
        slug: true,
        category: { select: { name: true } },
      },
    });
  }
);

const getPublishedPostsPageCached = contentCache(
  'published-posts-page',
  [BLOG_CACHE_TAG],
  async (safePage: number, limit: number) => {
    const where = publishedVisibleWhere;
    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (safePage - 1) * limit,
        take: limit,
        select: POST_LIST_SELECT,
      }),
      prisma.post.count({ where }),
    ]);
    return { posts, total };
  }
);

const getPostBySlugCached = contentCache(
  'post-by-slug',
  [BLOG_CACHE_TAG],
  async (slug: string) => {
    return prisma.post.findUnique({
      where: { slug },
      include: {
        category: { select: { name: true, slug: true, color: true } },
        postTags: { include: { tag: true } },
      },
    });
  }
);

export const getPostsByTagCached = contentCache(
  'posts-by-tag',
  [BLOG_CACHE_TAG],
  async (decodedTag: string) => {
    const hyphen = hyphenatedTagSlug(decodedTag);
    const spaced = decodeTagParam(decodedTag).trim().replace(/-/g, ' ');
    const variants = Array.from(new Set([decodedTag, hyphen, spaced].filter(Boolean)));
    const posts = await prisma.post.findMany({
      where: {
        published: true,
        slug: { notIn: REDIRECTED_BLOG_SLUGS },
        OR: variants.flatMap((value) => [
          { tags: { has: value } },
          { postTags: { some: { tag: { slug: value } } } },
          { postTags: { some: { tag: { name: value } } } },
        ]),
      },
      select: POST_LIST_SELECT,
      orderBy: { createdAt: 'desc' },
    });
    return posts.map(reviveDates);
  }
);

export const getPostsByCategorySlugCached = contentCache(
  'posts-by-category-slug',
  [BLOG_CACHE_TAG],
  async (categorySlug: string) => {
    const categoryRecord = await prisma.category.findUnique({
      where: { slug: categorySlug },
      select: { id: true, name: true, description: true, slug: true },
    });
    if (!categoryRecord) return { categoryRecord: null, posts: [] };
    const posts = await prisma.post.findMany({
      where: {
        categoryId: categoryRecord.id,
        published: true,
        slug: { notIn: REDIRECTED_BLOG_SLUGS },
      },
      select: POST_LIST_SELECT,
      orderBy: { createdAt: 'desc' },
    });
    return { categoryRecord, posts: posts.map(reviveDates) };
  }
);

function navCategoryName(category: unknown) {
  if (typeof category === 'string') return category;
  if (category && typeof category === 'object' && 'name' in category) {
    const name = (category as { name?: unknown }).name;
    if (typeof name === 'string' && name) return name;
  }
  return '';
}

async function fallbackNavPosts(): Promise<BlogNavPost[]> {
  const data = await fetchFallbackJson(`/api/posts?limit=${NAV_POST_LIMIT}&fields=nav`);
  const rows = Array.isArray(data?.posts) ? data.posts : [];
  return rows
    .filter((post: { slug?: string }) => !REDIRECTED_BLOG_SLUGS.includes(String(post.slug || '')))
    .map((post: { title?: string; slug?: string; category?: unknown }) => ({
      title: String(post.title || ''),
      slug: String(post.slug || ''),
      category: navCategoryName(post.category) || 'כללי',
    }));
}

/** Titles and slugs only, same 100-post window the nav used to fetch in the browser. */
export async function getPublishedNavPosts(): Promise<BlogNavPost[]> {
  if (!process.env.DATABASE_URL && contentFallbackOrigin) {
    return fallbackNavPosts();
  }
  try {
    const posts = await getPublishedNavPostsCached();
    return posts.map((post) => ({
      title: post.title,
      slug: post.slug,
      category: post.category?.name || 'כללי',
    }));
  } catch (error) {
    if (!contentFallbackOrigin) throw error;
    console.warn('Nav posts DB read failed, using content fallback:', error);
    return fallbackNavPosts();
  }
}

const contentFallbackOrigin = (process.env.CONTENT_FALLBACK_ORIGIN || '').replace(/\/$/, '');

function asDate(value: string | Date) {
  return value instanceof Date ? value : new Date(value);
}

async function fetchFallbackJson(path: string) {
  if (!contentFallbackOrigin) return null;
  // revalidate matches the blog ISR window. no-store would force a static
  // page to become dynamic and fail the request.
  const response = await fetch(`${contentFallbackOrigin}${path}`, {
    next: { revalidate: CONTENT_REVALIDATE_SECONDS, tags: [BLOG_CACHE_TAG] },
  });
  if (!response.ok) return null;
  return response.json();
}

async function fallbackPublishedPostsPage(page: number, limit: number) {
  const data = await fetchFallbackJson(`/api/posts?page=${page}&limit=${limit}`);
  const rows = (Array.isArray(data?.posts) ? data.posts : []).filter(
    (post: Record<string, unknown>) => !REDIRECTED_BLOG_SLUGS.includes(String(post.slug || ''))
  );
  return {
    posts: rows.map((post: Record<string, unknown>) => ({
      ...post,
      category: {
        name: typeof post.category === 'string' ? post.category : 'כללי',
        slug: typeof post.categorySlug === 'string' ? post.categorySlug : '',
        color: typeof post.categoryColor === 'string' ? post.categoryColor : null,
        description: null,
      },
      createdAt: asDate(String(post.createdAt || Date.now())),
      updatedAt: asDate(String(post.updatedAt || Date.now())),
    })),
    pagination: data?.pagination || {
      page,
      limit,
      total: rows.length,
      pages: 1,
    },
  };
}

async function fallbackPostBySlug(slug: string) {
  const post = await fetchFallbackJson(`/api/posts/${encodeURIComponent(slug)}`);
  if (!post || post.error) return null;
  return {
    ...post,
    createdAt: asDate(post.createdAt),
    updatedAt: asDate(post.updatedAt),
  };
}

export async function getPublishedPostsPage(page = 1, limit = BLOG_POSTS_PER_PAGE) {
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  if (!process.env.DATABASE_URL && contentFallbackOrigin) {
    return fallbackPublishedPostsPage(safePage, limit);
  }
  try {
  const { posts, total } = await getPublishedPostsPageCached(safePage, limit);

  return {
    posts: posts.map(reviveDates),
    pagination: {
      page: safePage,
      limit,
      total,
      pages: Math.max(1, Math.ceil(total / limit) || 1),
    },
  };
  } catch (error) {
    if (!contentFallbackOrigin) throw error;
    console.warn('Published posts DB read failed, using content fallback:', error);
    return fallbackPublishedPostsPage(safePage, limit);
  }
}

export async function getPostBySlug(slug: string) {
  if (!process.env.DATABASE_URL && contentFallbackOrigin) {
    return fallbackPostBySlug(slug);
  }
  try {
    const post = await getPostBySlugCached(slug);
    return post ? reviveDates(post) : null;
  } catch (error) {
    if (!contentFallbackOrigin) throw error;
    console.warn('Blog post DB read failed, using content fallback:', error);
    return fallbackPostBySlug(slug);
  }
}

export const getPublishedPostTitles = contentCache(
  'published-post-titles',
  [BLOG_CACHE_TAG],
  async () => {
    return prisma.post.findMany({
      where: publishedVisibleWhere,
      select: { slug: true, title: true },
    });
  }
);

export const getCategoryLeafRows = contentCache(
  'category-leaf-rows',
  [BLOG_CACHE_TAG],
  async () => {
    return prisma.category.findMany({ select: { slug: true, name: true } });
  }
);

export const getTagLeafRows = contentCache(
  'tag-leaf-rows',
  [BLOG_CACHE_TAG],
  async () => {
    return prisma.tag.findMany({ select: { slug: true, name: true } });
  }
);

export async function getTagLabel(value: string): Promise<string> {
  const normalizeBrandLabel = (label: string) =>
    /^top[\s-]*webstac?k$/i.test(label.trim()) ? 'Top Webstack' : label;
  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    decoded = value;
  }
  try {
    const tag = await prisma.tag.findFirst({
      where: {
        OR: [{ slug: decoded }, { name: decoded }, { slug: value }, { name: value }],
      },
      select: { name: true },
    });
    const name = tag?.name?.trim();
    if (name) return normalizeBrandLabel(name);
  } catch {
    // fall through to the decoded path segment
  }
  return normalizeBrandLabel(decoded.replace(/-/g, ' '));
}

export async function getPostsByCategory(categorySlug: string) {
  const { posts } = await getPostsByCategorySlugCached(categorySlug);
  return posts;
}

export async function getRelatedPosts(currentPostId: string, categorySlug: string) {
  const { posts } = await getPostsByCategorySlugCached(categorySlug);
  return posts.filter((post) => post.id !== currentPostId).slice(0, 3);
}

export async function searchPosts(tag: string) {
  return getPostsByTagCached(tag);
}

export async function createPost(data: {
  title: string;
  content: string;
  excerpt: string;
  mainImage: string;
  images?: string[];
  categorySlug: string;
  tags: string[];
  authorName: string;
  authorEmail: string;
  metaTitle: string;
  metaDesc: string;
}) {
  const slug = data.title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');

  const category = await prisma.category.findUnique({
    where: { slug: data.categorySlug }
  });

  return prisma.post.create({
    data: {
      title: data.title,
      content: data.content,
      excerpt: data.excerpt,
      mainImage: data.mainImage,
      images: data.images || [],
      categoryId: category?.id || null,
      tags: data.tags,
      authorName: data.authorName,
      authorEmail: data.authorEmail,
      metaTitle: data.metaTitle,
      metaDesc: data.metaDesc,
      slug,
      published: false,
    },
  });
}