import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Services from './components/Services';
import ServiceAreas from './components/ServiceAreas';
import WebDevNicheHub from './components/WebDevNicheHub';
import Team from './components/Team';
import Contact from './components/Contact';
import Technologies from './components/Technologies';
import HomeSchema from './components/HomeSchema';
import FeaturedHomePosts from './components/FeaturedHomePosts';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
import { applyHardcodedPageMetadata, DEFAULT_OG_IMAGE } from '../lib/seo';
import KineticMarquee from './components/home-editorial/KineticMarquee';
import SolutionSelector from './components/home-editorial/SolutionSelector';
import EditorialEffects from './components/home-editorial/EditorialEffects';
import { grotesk } from './components/home-editorial/fonts';
import './components/home-editorial/home-editorial.css';
import './components/showcase/home-showcase.css';
import ShowcaseHero from './components/showcase/ShowcaseHero';
import ProjectsGallery from './components/showcase/ProjectsGallery';
import ReviewsShowcase from './components/showcase/ReviewsShowcase';
import ProcessShowcase from './components/showcase/ProcessShowcase';
import ShowcaseMotion from './components/showcase/ShowcaseMotion';
import { getShowcaseProjects } from './components/showcase/data';

const HomeFAQ = dynamic(() => import('./components/HomeFAQ'));
const Blog = dynamic(() => import('./components/Blog'));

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

export default async function Home() {
  const projects = await getShowcaseProjects();
  return (
    <>
      <SeoAgentPageExtras path="/" />
      <HomeSchema />
      <div className={`tws-home sc-home ${grotesk.variable}`}>
        <EditorialEffects />
        <ShowcaseMotion />
        <ShowcaseHero
          projects={projects}
          eyebrow="WEB ARCHITECTURE · SEO & GEO ENGINE"
          titleLines={['בניית וקידום ', 'אתרים לעסקים ', '– Top Webstack']}
          extraHeading="סוכנות דיגיטל מפרדס חנה"
          subtitle="אנחנו מספקים לעסקים בניית אתרים, קידום בגוגל (SEO), קמפיינים ממומנים וקידום במנועי AI"
          readyLabel="מוכן ביום אחד"
          ctas={[
            { href: '/contact', label: 'צור קשר' },
            { href: '#solutions', label: 'מה העסק שלך צריך?', variant: 'secondary' },
          ]}
        />

        <KineticMarquee />

        <ProjectsGallery projects={projects} />

        <ReviewsShowcase />

        <Services />

        <SolutionSelector />

        <ProcessShowcase />

        <div className="tws-legacy">
          <WebDevNicheHub />

          <ServiceAreas includeExtraServices />

          <section data-reveal>
            <Team />
          </section>

          <section data-reveal>
            <Technologies />
          </section>

          <section data-reveal>
            <HomeFAQ />
          </section>

          <section data-reveal>
            <FeaturedHomePosts />
            <Blog />
          </section>

          <section data-reveal>
            <Contact />
          </section>
        </div>
      </div>
    </>
  );
}
