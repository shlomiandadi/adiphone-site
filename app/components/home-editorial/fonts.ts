import { Space_Grotesk } from 'next/font/google';

// Latin-only display face for the English eyebrow labels. Not preloaded: it never carries LCP text.
export const grotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  preload: false,
  variable: '--font-grotesk',
});
