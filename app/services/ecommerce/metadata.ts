import { Metadata } from 'next';
import { absoluteUrl, PAGE_META_OVERRIDES } from '../../../lib/seo';

const { title, description } = PAGE_META_OVERRIDES['/services/ecommerce'];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: absoluteUrl('/services/ecommerce'),
  },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/services/ecommerce'),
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
