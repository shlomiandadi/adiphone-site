import { metadata as serviceMetadata } from './metadata';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
import { applyHardcodedPageMetadata } from '../../../lib/seo';

export const revalidate = 3600;

export async function generateMetadata() {
  const merged = await mergeSeoAgentMetadata('/services/ecommerce', serviceMetadata);
  return applyHardcodedPageMetadata('/services/ecommerce', merged);
}

export default function EcommerceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SeoAgentPageExtras path="/services/ecommerce" />
      {children}
    </>
  );
}
