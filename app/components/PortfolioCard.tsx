import Link from 'next/link';
import { responsiveAttributes } from '../../lib/responsiveImage';
import { t } from '../t8/cx';

interface Project {
  title: string;
  image: string;
  description: string;
  category: string;
  href?: string;
  imageSrc?: string;
}

interface PortfolioCardProps {
  project: Project;
}

export default function PortfolioCard({ project }: PortfolioCardProps) {
  const src = project.imageSrc || `/images/portfolio/${project.image}.svg`;
  const card = (
    <div className={t('pfc8 pfk8')}>
      <span className={t('sh71 br pfm8')}>
        <span className={t('bb')} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <img
          alt={project.title}
          width={360}
          height={192}
          {...responsiveAttributes(src, {
            sizes: '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px',
            widths: [360, 480, 720],
            fetchPriority: 'low',
            priority: false,
          })}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />
      </span>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {project.category ? <span className={t('pfg8')}>{project.category}</span> : null}
    </div>
  );

  if (project.href) {
    return (
      <Link href={project.href} className={t('pfl8')}>
        {card}
      </Link>
    );
  }

  return card;
}
