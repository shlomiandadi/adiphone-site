import { metadata as pageMetadata, viewport as pageViewport } from './metadata';
import { createSeoAgentGenerateMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';

export const generateMetadata = createSeoAgentGenerateMetadata("/services/ppc/meta-ads", pageMetadata);
export const viewport = pageViewport;

export default function MetaAdsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SeoAgentPageExtras path="/services/ppc/meta-ads" />
      {children}
    </>
  );
}
