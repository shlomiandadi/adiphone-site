export type SeoAgentFaqItem = {
  question: string;
  answer: string;
};

export type SeoAgentPageOverride = {
  title?: string;
  description?: string;
  canonical?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  /** Plain text shown at the start of a blog article. */
  shortAnswer?: string;
  faq?: SeoAgentFaqItem[];
  schemaMarkup?: string;
};

export type SeoAgentRedirect = {
  from: string;
  to: string;
  status?: 301 | 302;
};

export type SeoAgentFieldChange = { before?: unknown; after?: unknown };

/** What one `apply_change` wrote, field by field, so `revert_change` can put the earlier values back. */
export type SeoAgentChange = {
  changeId: string;
  at: string;
  revertedAt?: string;
  pages: Record<string, Record<string, SeoAgentFieldChange>>;
  redirects?: SeoAgentFieldChange;
  llms?: SeoAgentFieldChange;
};

export type SeoAgentStoreState = {
  pages: Record<string, SeoAgentPageOverride>;
  redirects: SeoAgentRedirect[];
  llms: string;
  /** Newest last. Kept in Neon only; page rendering and the Blobs mirror never carry it. */
  changes?: SeoAgentChange[];
};

export type SeoAgentApplyPayload = {
  action?: string;
  type?: string;
  changeId?: string;
  path?: string;
  url?: string;
  title?: string;
  seoTitle?: string;
  metaTitle?: string;
  description?: string;
  metaDescription?: string;
  metaDesc?: string;
  keywords?: string | string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonical?: string;
  shortAnswer?: string;
  faq?: SeoAgentFaqItem[];
  faqs?: SeoAgentFaqItem[];
  schema?: unknown;
  schemaMarkup?: string;
  jsonLd?: unknown;
  override?: Partial<SeoAgentPageOverride> & { path?: string; url?: string };
  overrides?: Record<string, Partial<SeoAgentPageOverride> | null>;
  pages?: Array<Partial<SeoAgentPageOverride> & { path?: string; url?: string }>;
  redirects?: SeoAgentRedirect[] | Record<string, string>;
  llmsTxt?: string;
  llms?: string;
  revalidate?: string[];
  paths?: string[];
};
