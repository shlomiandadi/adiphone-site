import { metadata as pageMetadata, viewport as pageViewport } from './metadata';
import { createSeoAgentGenerateMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';

export const generateMetadata = createSeoAgentGenerateMetadata("/services/digital-business-card", pageMetadata);
export const viewport = pageViewport;

export default function DigitalBusinessCardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SeoAgentPageExtras path="/services/digital-business-card" />
      {children}
    </>
  );
}
