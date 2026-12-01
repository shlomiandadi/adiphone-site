import { metadata as serviceMetadata, viewport as serviceViewport } from './metadata';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
import { applyHardcodedPageMetadata } from '../../../lib/seo';

export async function generateMetadata() {
  const merged = await mergeSeoAgentMetadata('/services/web-development', serviceMetadata);
  return applyHardcodedPageMetadata('/services/web-development', merged);
}
export const viewport = serviceViewport;

export default function WebDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SeoAgentPageExtras path="/services/web-development" />
      {children}
    </>
  );
}
