import { metadata as serviceMetadata, viewport as serviceViewport } from './metadata';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
import { applyHardcodedPageMetadata } from '../../../lib/seo';

export async function generateMetadata() {
  const merged = await mergeSeoAgentMetadata('/services/wordpress', serviceMetadata);
  return applyHardcodedPageMetadata('/services/wordpress', merged);
}
export const viewport = serviceViewport;

export default function WordPressLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SeoAgentPageExtras path="/services/wordpress" />
      {children}
    </>
  );
}
