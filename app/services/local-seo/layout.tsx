import { metadata as pageMetadata, viewport as pageViewport } from './metadata';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
import { applyHardcodedPageMetadata } from '../../../lib/seo';

export async function generateMetadata() {
  const merged = await mergeSeoAgentMetadata('/services/local-seo', pageMetadata);
  return applyHardcodedPageMetadata('/services/local-seo', merged);
}
export const viewport = pageViewport;

export default function LocalSeoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SeoAgentPageExtras path="/services/local-seo" />
      {children}
    </>
  );
}
