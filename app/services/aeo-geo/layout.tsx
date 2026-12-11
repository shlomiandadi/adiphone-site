import { metadata as pageMetadata, viewport as pageViewport } from './metadata';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
import { reapplyCodeMetadata } from '../../../lib/seo';

export async function generateMetadata() {
  const merged = await mergeSeoAgentMetadata('/services/aeo-geo', pageMetadata);
  return reapplyCodeMetadata('/services/aeo-geo', pageMetadata, merged);
}
export const viewport = pageViewport;

export default function AeoGeoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SeoAgentPageExtras path="/services/aeo-geo" />
      {children}
    </>
  );
}
