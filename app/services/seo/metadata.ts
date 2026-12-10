import type { Metadata } from 'next';
import { absoluteUrl, PAGE_META_OVERRIDES } from '../../../lib/seo';

const { title, description } = PAGE_META_OVERRIDES['/services/seo'];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: absoluteUrl('/services/seo'),
  },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/services/seo'),
    type: 'website',
    locale: 'he_IL',
    siteName: 'Top Webstack',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#03173A',
};
