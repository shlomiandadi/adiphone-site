import { metadata as pageMetadata, viewport as pageViewport } from './metadata';
import { createSeoAgentGenerateMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';

export const generateMetadata = createSeoAgentGenerateMetadata("/services/ppc/tiktok-ads", pageMetadata);
export const viewport = pageViewport;

export default function TiktokAdsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SeoAgentPageExtras path="/services/ppc/tiktok-ads" />
      {children}
    </>
  );
}
