import { metadata as serviceMetadata, viewport as serviceViewport } from './metadata';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
import { reapplyCodeMetadata } from '../../../lib/seo';

export const revalidate = 3600;

export async function generateMetadata() {
  const merged = await mergeSeoAgentMetadata('/services/software-development', serviceMetadata);
  return reapplyCodeMetadata('/services/software-development', serviceMetadata, merged);
}
export const viewport = serviceViewport;

export default function SoftwareDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SeoAgentPageExtras path="/services/software-development" />
      {children}
    </>
  );
}
