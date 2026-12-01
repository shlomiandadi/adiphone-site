import { metadata as pageMetadata, viewport as pageViewport } from './metadata';
import { mergeSeoAgentMetadata, SeoAgentPageExtras } from '@/seo-agent-apply';
import { reapplyCodeMetadata } from '../../../lib/seo';

export async function generateMetadata() {
  const merged = await mergeSeoAgentMetadata('/services/bniyat-atarim-hadera', pageMetadata);
  return reapplyCodeMetadata('/services/bniyat-atarim-hadera', pageMetadata, merged);
}
export const viewport = pageViewport;

export default function BniyatAtarimHaderaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SeoAgentPageExtras path="/services/bniyat-atarim-hadera" />
      {children}
    </>
  );
}
