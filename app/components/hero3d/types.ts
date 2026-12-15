import type { ReactNode } from 'react';

export type HeroTheme =
  | 'home'
  | 'web-development'
  | 'seo'
  | 'ppc'
  | 'aeo-geo'
  | 'ecommerce'
  | 'wordpress'
  | 'ui-design'
  | 'apps'
  | 'software'
  | 'ai'
  | 'analytics'
  | 'cloud'
  | 'local'
  | 'pricing'
  | 'about'
  | 'contact'
  | 'portfolio'
  | 'blog'
  | 'services'
  | 'chatgpt-ads'
  | 'faq'
  | 'check';

export type HeroCta = {
  href: string;
  label: string;
  variant?: 'primary' | 'secondary';
  external?: boolean;
};

export type Hero3DProps = {
  theme: HeroTheme;
  title: ReactNode;
  subtitle?: React.ReactNode;
  /** Compact starting-price / response-time line under the H1. Not a heading. */
  priceLine?: string;
  eyebrow?: string;
  extraHeading?: string;
  extraHeadingAs?: 'h2' | 'p';
  ctas?: HeroCta[];
  cityName?: string;
  align?: 'start' | 'center';
  /** Homepage-only mark. Other pages omit it so its client code stays off their bundles. */
  mark?: ReactNode;
  /** Page-specific decorative stage (aria-hidden) that replaces the default layer stack. */
  stage?: ReactNode;
  /** Same as `stage`, as trusted static markup from the design (rendered directly into `.t8-stg`). */
  stageHtml?: string;
  /** Words for the running strip under the hero (repeats words already on the page). */
  marquee?: string[];
  /** Small fact row under the CTAs. Facts only. */
  facts?: { value: ReactNode; label: string }[];
  children?: ReactNode;
};
