import { getPublishedPortfolioList } from '../../lib/portfolioPublic';
import PortfolioSection, { type HomePortfolioProject } from './PortfolioSection';

async function fetchProjects(): Promise<HomePortfolioProject[]> {
  try {
    const list = await getPublishedPortfolioList();
    return list.slice(0, 3).map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      image: p.image,
      description: p.description,
    }));
  } catch {
    return [];
  }
}

export default async function Portfolio() {
  const projects = await fetchProjects();
  return <PortfolioSection projects={projects} />;
}
