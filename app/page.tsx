import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Services from './components/Services';
import ServiceAreas from './components/ServiceAreas';
import WebDevNicheHub from './components/WebDevNicheHub';
import Portfolio from './components/Portfolio';
import Team from './components/Team';
import Contact from './components/Contact';
import ProcessSteps from './components/ProcessSteps';
import Technologies from './components/Technologies';
import HomeSchema from './components/HomeSchema';
import FeaturedHomePosts from './components/FeaturedHomePosts';
import Testimonials from './components/Testimonials';
import Hero3D from './components/hero3d/Hero3D';
import HeroLogoMark from './components/logo3d/HeroLogoMark';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
import { applyHardcodedPageMetadata, DEFAULT_OG_IMAGE } from '../lib/seo';
import KineticMarquee from './components/home-editorial/KineticMarquee';
import SolutionSelector from './components/home-editorial/SolutionSelector';
import ImpactCounters from './components/home-editorial/ImpactCounters';
import EditorialEffects from './components/home-editorial/EditorialEffects';
import { grotesk } from './components/home-editorial/fonts';
import './components/home-editorial/home-editorial.css';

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

export default function Home() {
  return (
    <>
      <SeoAgentPageExtras path="/" />
      <HomeSchema />
      <div className={`tws-home overflow-hidden ${grotesk.variable}`}>
        <EditorialEffects />
        <Hero3D
          theme="home"
          mark={<HeroLogoMark />}
          eyebrow="WEB ARCHITECTURE · SEO & GEO ENGINE"
          title="בניית וקידום אתרים לעסקים – Top Webstack"
          extraHeading="סוכנות דיגיטל מפרדס חנה"
          priceLine="דף נחיתה החל מ-799 ₪ · אתר תדמית החל מ-1,499 ₪ · מוכן ביום אחד"
          subtitle="אנחנו מספקים לעסקים בניית אתרים, קידום בגוגל (SEO), קמפיינים ממומנים וקידום במנועי AI"
          ctas={[
            { href: '/contact', label: 'צור קשר' },
            { href: '#solutions', label: 'מה העסק שלך צריך?', variant: 'secondary' },
          ]}
        />

        <KineticMarquee />

        <SolutionSelector />

        <Services />

        <ImpactCounters />

        <div className="tws-legacy">
        <section data-reveal>
          <ProcessSteps />
        </section>

        <section data-reveal>
          <Technologies />
        </section>

        <WebDevNicheHub />

        <ServiceAreas includeExtraServices />

        <section data-reveal>
          <Portfolio />
        </section>

        <section data-reveal>
          <Team />
        </section>

        <section data-reveal>
          <Testimonials />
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
