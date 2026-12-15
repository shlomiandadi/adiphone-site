import Link from 'next/link';
import { responsiveAttributes, type ResponsiveImageAttrs } from '../../../lib/responsiveImage';
import ProjectGallery from './ProjectGallery';
import { t } from '../../t8/cx';

export const PORTFOLIO_HERO_IMAGE = {
  sizes: '(max-width: 1199px) calc(100vw - 2rem), 640px',
  widths: [480, 640, 720, 828, 1200, 1600],
  priority: true as const,
  coverIfTallerThan: '4:5',
};

interface Project {
  id: string;
  name: string;
  slug: string;
  image?: string;
  images?: string[];
  description?: string;
  descriptionRich?: string;
  technologies?: string[];
  url?: string;
}

type CaseStudy = {
  challenge: string;
  solution: string;
  result: string;
};

type RelatedService = {
  serviceHref: string;
  serviceLabel: string;
};

export default function ProjectPageClient({
  project,
  caseStudy = null,
  relatedService = null,
  heroImage = null,
}: {
  project: Project;
  caseStudy?: CaseStudy | null;
  relatedService?: RelatedService | null;
  heroImage?: ResponsiveImageAttrs | null;
}) {
  const images = project.images || [];
  const hero =
    heroImage ||
    (project.image ? responsiveAttributes(project.image, PORTFOLIO_HERO_IMAGE) : null);
  const caseStudySteps = caseStudy
    ? [
        caseStudy.challenge ? { title: 'האתגר', description: caseStudy.challenge } : null,
        caseStudy.solution ? { title: 'הפתרון', description: caseStudy.solution } : null,
        caseStudy.result ? { title: 'התוצאה', description: caseStudy.result } : null,
      ].filter((step): step is { title: string; description: string } => Boolean(step))
    : [];

  return (
    <>
      <section className={t('tpl ahz8 pjh8')}>
        <div className={t('w')}>
          <div className={t('tx')}>
            <h1>{project.name}</h1>
            {(relatedService || (project.technologies && project.technologies.length > 0)) && (
              <div className={t('pjt8')}>
                {relatedService ? (
                  <Link href={relatedService.serviceHref} className={t('pjs8')}>
                    {relatedService.serviceLabel}
                  </Link>
                ) : null}
                {(project.technologies || []).map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>
            )}
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={t('btn wh pju8')}
              >
                מעבר לאתר הפרויקט
              </a>
            )}
          </div>
          <div className={t('hm8')}>
            {hero ? (
              <img
                alt={project.name}
                width={864}
                height={320}
                src={hero.src}
                srcSet={hero.srcSet}
                sizes={hero.sizes}
                loading="eager"
                fetchPriority="high"
                decoding="auto"
              />
            ) : (
              <div className={t('hmf8')} aria-hidden="true" />
            )}
          </div>
        </div>
      </section>

      <section className={t('zs wt sheet pjb8')}>
        <div className={t('w')}>
          <ProjectGallery name={project.name} description={project.description} images={images} />

          {caseStudySteps.length > 0 && (
            <section className={t('pjc8')} aria-label="סיפור מקרה">
              <h2>סיפור המקרה</h2>
              <div className={t('g8 g8-3')}>
                {caseStudySteps.map((step, index) => (
                  <blockquote key={step.title} className={t('pjq8')}>
                    <span className={t('pjn8')}>{index + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </blockquote>
                ))}
              </div>
            </section>
          )}

          {project.descriptionRich && (
            <div className={t('pjr8')}>
              <div dangerouslySetInnerHTML={{ __html: project.descriptionRich }} />
            </div>
          )}

          <div className={t('pjk8')}>
            <Link href="/portfolio">
              <span aria-hidden>→</span>
              חזרה לכל הפרויקטים
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
