import { metadata as pageMetadata, viewport as pageViewport } from './metadata';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
import { reapplyCodeMetadata } from '../../lib/seo';

export async function generateMetadata() {
  const merged = await mergeSeoAgentMetadata('/pricing', pageMetadata);
  return reapplyCodeMetadata('/pricing', pageMetadata, merged);
}
export const viewport = pageViewport;

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SeoAgentPageExtras path="/pricing" />
      {children}
    </>
  );
}
