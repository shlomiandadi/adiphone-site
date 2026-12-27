import { metadata as pageMetadata, viewport as pageViewport } from './metadata';
import { createSeoAgentGenerateMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';

export const generateMetadata = createSeoAgentGenerateMetadata(
  '/services/automation/whatsapp-ai-bot',
  pageMetadata
);
export const viewport = pageViewport;

export default function WhatsappAiBotLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SeoAgentPageExtras path="/services/automation/whatsapp-ai-bot" />
      {children}
    </>
  );
}
