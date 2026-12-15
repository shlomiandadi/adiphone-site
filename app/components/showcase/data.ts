import { getPublishedPortfolioList } from '../../../lib/portfolioPublic';

export type ShowcaseProject = {
  id: string;
  name: string;
  slug: string;
  image?: string | null;
  description?: string | null;
  technologies?: string[] | null;
};

/** Real, published portfolio projects (same source as /portfolio). Empty list if the DB is unreachable. */
export async function getShowcaseProjects(): Promise<ShowcaseProject[]> {
  try {
    const rows = (await getPublishedPortfolioList()) as ShowcaseProject[];
    return orderForShowcase(rows.filter((p) => p && p.slug && p.name));
  } catch {
    return [];
  }
}

/** Projects whose cover is a full-page screenshot lead the gallery; everything else keeps the portfolio order. */
const LEAD_SLUGS = ['topwebstack-landing', 'leads-wa-system', 'panda-bot', 'seo-agent-tools'];

export function orderForShowcase(projects: ShowcaseProject[]): ShowcaseProject[] {
  const lead = LEAD_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean) as ShowcaseProject[];
  return [...lead, ...projects.filter((p) => !LEAD_SLUGS.includes(p.slug))];
}

/** Cloudinary delivery transform, e.g. cld(url, 'c_fill,w_540,h_380,g_north,f_auto,q_auto'). Other hosts pass through. */
export function cld(url: string | null | undefined, transform: string): string | null {
  if (!url) return null;
  const marker = '/image/upload/';
  const i = url.indexOf(marker);
  if (i < 0 || !url.includes('res.cloudinary.com')) return url;
  return `${url.slice(0, i + marker.length)}${transform}/${url.slice(i + marker.length)}`;
}

/** "פנדה בוט – לוח נסיעות" -> ["פנדה בוט", "לוח נסיעות"] (split on the dash used in project names). */
export function splitName(name: string): [string, string | null] {
  const m = name.split(/\s[–-]\s/);
  if (m.length < 2) return [name, null];
  return [m[0], m.slice(1).join(' ')];
}
