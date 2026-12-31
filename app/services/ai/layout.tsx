import { metadata as serviceMetadata, viewport as serviceViewport } from './metadata';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
import { applyHardcodedPageMetadata } from '../../../lib/seo';

export const revalidate = 3600;

export async function generateMetadata() {
  const merged = await mergeSeoAgentMetadata('/services/ai', serviceMetadata);
  return applyHardcodedPageMetadata('/services/ai', merged);
}
export const viewport = serviceViewport;

export default function AILayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SeoAgentPageExtras path="/services/ai" />
      {children}
    </>
  );
}
