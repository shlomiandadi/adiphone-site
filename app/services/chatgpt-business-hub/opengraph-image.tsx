import { serviceOgImage, serviceOgContentType, serviceOgSize } from '@/lib/og/service-og-image';

export const alt = 'פרופיל עסקי ב-ChatGPT Business Hub | Top Webstack';
export const size = serviceOgSize;
export const contentType = serviceOgContentType;
export const runtime = 'nodejs';

export default function OpenGraphImage() {
  return serviceOgImage('פרופיל עסקי ב-ChatGPT Business Hub');
}
