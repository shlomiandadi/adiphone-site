import React from 'react';
import Link from 'next/link';
import Hero3D from '../components/hero3d/Hero3D';
import PortfolioDemos from '../components/PortfolioDemos';
import { responsiveAttributes } from '../../lib/responsiveImage';
import { getPublishedPortfolioList } from '../../lib/portfolioPublic';
import { t } from '../t8/cx';
import { PortfolioStage } from '../components/hero3d/stages';
import { Band } from '../t8/inner';

export const revalidate = 3600;

interface Project {
  id: string;
  name: string;
  slug: string;
  image?: string;
  description?: string;
}

const cloudinaryBase = 'https://res.cloudinary.com/dooxg35gj/image/upload/v1753362055/portfolio/';

async function fetchProjects(): Promise<Project[]> {
  try {
    return await getPublishedPortfolioList();
  } catch {
    return [];
  }
}

export default async function PortfolioPage() {
  const projects = await fetchProjects();

  return (
    <main className={t('tpl')}>
      <Hero3D
        theme="portfolio"
        title="הפרויקטים שלנו"
        subtitle="עבודות אמיתיות מתיק העבודות של Top Webstack"
        align="center"
        ctas={[{ href: '/contact', label: 'דברו איתנו על הפרויקט הבא' }]}
        stage={<PortfolioStage items={projects} />}
        marquee={projects.slice(0, 8).map((p) => p.name)}
      />
      <PortfolioDemos />
      <Band tone="dk">
        {projects.length === 0 ? (
          <p className={t('emp8')}>לא נמצאו פרויקטים.</p>
        ) : (
          <div className={t('pf8')}>
            {projects.map((project) => (
              <Link key={project.id} href={`/portfolio/${project.slug}`} className={t('pfc8')}>
                <span className={t('sh71 br pfm8')}>
                  <span className={t('bb')} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <img
                    alt={project.name}
                    width={720}
                    height={450}
                    {...responsiveAttributes(project.image || `${cloudinaryBase}${project.slug}.jpg`, {
                      sizes: '(max-width: 759px) 100vw, (max-width: 1199px) 50vw, 420px',
                      widths: [360, 480, 720, 960],
                    })}
                  />
                </span>
                <h2>{project.name}</h2>
                <p>{project.description}</p>
              </Link>
            ))}
          </div>
        )}
      </Band>
    </main>
  );
} 