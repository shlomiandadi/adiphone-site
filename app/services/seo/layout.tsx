import { metadata as serviceMetadata, viewport as serviceViewport } from './metadata';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
import { applyHardcodedPageMetadata } from '../../../lib/seo';

export async function generateMetadata() {
  const merged = await mergeSeoAgentMetadata('/services/seo', serviceMetadata);
  return applyHardcodedPageMetadata('/services/seo', merged);
}
export const viewport = serviceViewport;

export default function SEOLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SeoAgentPageExtras path="/services/seo" />
      {children}
    </>
  );
}
