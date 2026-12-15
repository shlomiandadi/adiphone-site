import type { Metadata } from 'next';
import HomeSchema from './components/HomeSchema';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
import { applyHardcodedPageMetadata, DEFAULT_OG_IMAGE } from '../lib/seo';
import { getShowcaseProjects } from './components/showcase/data';
import { getPublishedPostsPage } from '../lib/posts';
import { FAQ_TOTAL } from '../lib/faq';
import Home8, { type HomePost } from './t8/home/Home';

const HOME_TITLE =
  'בניית אתרים וקידום אורגני (SEO/AEO/GEO) לעסקים | Top Webstack';
const HOME_DESCRIPTION =
  'בניית אתרים וקידום לעסקים: דף נחיתה החל מ-799 ₪ ואתר תדמית החל מ-1,499 ₪ - מוכן ביום אחד. קידום בגוגל (SEO/AI) וקמפיינים. ייעוץ: 050-9159951.';

const homeMetadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    type: 'website',
    locale: 'he_IL',
    siteName: 'Top Webstack',
    url: 'https://topwebstack.co.il',
    images: [
      {
        url: DEFAULT_OG_IMAGE.url,
        width: DEFAULT_OG_IMAGE.width,
        height: DEFAULT_OG_IMAGE.height,
        alt: DEFAULT_OG_IMAGE.alt,
      },
    ],
  },
};

// Public homepage: ISR so origin HTML is not rebuilt on every Lighthouse/cold hit.
// CMS/admin writes already call revalidatePath('/'); 600s is the fallback window.
export const revalidate = 600;

export async function generateMetadata() {
  const merged = await mergeSeoAgentMetadata('/', homeMetadata);
  return applyHardcodedPageMetadata('/', merged);
}

async function getHomePosts(): Promise<HomePost[]> {
  try {
    const { posts } = await getPublishedPostsPage(1, 3);
    return (posts as HomePost[]).slice(0, 3);
  } catch {
    return [];
  }
}

export default async function Home() {
  const [projects, posts] = await Promise.all([getShowcaseProjects(), getHomePosts()]);
  return (
    <>
      <SeoAgentPageExtras path="/" />
      <HomeSchema />
      <Home8 projects={projects} posts={posts} faqCount={FAQ_TOTAL} />
    </>
  );
}
