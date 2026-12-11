import { WHATSAPP_BASE } from './whatsapp.ts';

/** Verified public profiles. Do not invent extra networks. */
export const SOCIAL_FACEBOOK =
  'https://www.facebook.com/profile.php?id=61578707397365';
export const SOCIAL_INSTAGRAM = 'https://www.instagram.com/topwebstack/';
export const SOCIAL_YOUTUBE = 'https://www.youtube.com/@topwebstack';
/** Flip to true when the TikTok handle is confirmed — one-line enable for footer, contact, and sameAs. */
export const SOCIAL_TIKTOK_ENABLED = false;
export const SOCIAL_TIKTOK = 'https://www.tiktok.com/@topwebstack';
export const SOCIAL_GOODFIRMS = 'https://www.goodfirms.co/company/top-webstak';
export const SOCIAL_WIKIDATA = 'https://www.wikidata.org/wiki/Q142210631';
export const SOCIAL_LINKEDIN = 'https://www.linkedin.com/in/shlomi-malfuf-709961221/';
export const SOCIAL_X = 'https://x.com/shlomiMalfuf';
export const SOCIAL_WHATSAPP_CHANNEL =
  'https://whatsapp.com/channel/0029Vb9Uz2FDp2QJ7osNP72i';
export const SOCIAL_WHATSAPP_CHAT = WHATSAPP_BASE;

export type SocialNetworkId =
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'tiktok'
  | 'linkedin'
  | 'x'
  | 'whatsapp'
  | 'whatsapp-channel';

export type SocialNavLink = {
  id: SocialNetworkId;
  title: string;
  url: string;
  icon: SocialNetworkId;
  labelHe: string;
  openInNewTab: true;
  enabled: boolean;
};

/**
 * Footer / contact icon row — single source of truth for visible social links.
 * WhatsApp chat keeps the existing prefilled message (same number as SOCIAL_WHATSAPP_CHAT).
 */
export const SOCIAL_NAV_LINKS: SocialNavLink[] = [
  {
    id: 'facebook',
    title: 'Facebook',
    url: SOCIAL_FACEBOOK,
    icon: 'facebook',
    labelHe: 'פייסבוק',
    openInNewTab: true,
    enabled: true,
  },
  {
    id: 'instagram',
    title: 'Instagram',
    url: SOCIAL_INSTAGRAM,
    icon: 'instagram',
    labelHe: 'אינסטגרם',
    openInNewTab: true,
    enabled: true,
  },
  {
    id: 'youtube',
    title: 'YouTube',
    url: SOCIAL_YOUTUBE,
    icon: 'youtube',
    labelHe: 'יוטיוב',
    openInNewTab: true,
    enabled: true,
  },
  {
    id: 'tiktok',
    title: 'TikTok',
    url: SOCIAL_TIKTOK,
    icon: 'tiktok',
    labelHe: 'טיקטוק',
    openInNewTab: true,
    enabled: SOCIAL_TIKTOK_ENABLED,
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    url: SOCIAL_LINKEDIN,
    icon: 'linkedin',
    labelHe: 'לינקדאין',
    openInNewTab: true,
    enabled: true,
  },
  {
    id: 'x',
    title: 'X',
    url: SOCIAL_X,
    icon: 'x',
    labelHe: 'איקס',
    openInNewTab: true,
    enabled: true,
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    url: `${WHATSAPP_BASE}?text=${encodeURIComponent('אני מעוניין בשירות בניית אתרים אשמח שתחזרו אלי')}`,
    icon: 'whatsapp',
    labelHe: 'וואטסאפ',
    openInNewTab: true,
    enabled: true,
  },
  {
    id: 'whatsapp-channel',
    title: 'WhatsApp Channel',
    url: SOCIAL_WHATSAPP_CHANNEL,
    icon: 'whatsapp-channel',
    labelHe: 'ערוץ וואטסאפ',
    openInNewTab: true,
    enabled: true,
  },
];

/** Footer, contact, and CMS inject — unpublished networks stay in SOCIAL_NAV_LINKS only. */
export const PUBLISHED_SOCIAL_NAV_LINKS = SOCIAL_NAV_LINKS.filter((link) => link.enabled);

export function isPublishedSocialIcon(icon: string | null | undefined): boolean {
  if (!icon) return false;
  const match = SOCIAL_NAV_LINKS.find((link) => link.icon === icon);
  return Boolean(match?.enabled);
}

export const SOCIAL_LABELS: Record<string, string> = Object.fromEntries(
  SOCIAL_NAV_LINKS.map((link) => [link.icon, link.labelHe])
);

/** Organization / LocalBusiness / publisher sameAs — verified live brand properties. */
export const ORGANIZATION_SAME_AS = [
  SOCIAL_FACEBOOK,
  SOCIAL_INSTAGRAM,
  SOCIAL_YOUTUBE,
  SOCIAL_WIKIDATA,
  SOCIAL_X,
  SOCIAL_LINKEDIN,
  ...(SOCIAL_TIKTOK_ENABLED ? [SOCIAL_TIKTOK] : []),
  SOCIAL_WHATSAPP_CHANNEL,
  SOCIAL_WHATSAPP_CHAT,
  SOCIAL_GOODFIRMS,
] as const;

/** Person (founder / author) sameAs — personal profiles only. */
export const PERSON_SAME_AS = [SOCIAL_LINKEDIN, SOCIAL_X] as const;

export function organizationSameAs(...extra: Array<string | undefined | null>): string[] {
  return Array.from(
    new Set([
      ...ORGANIZATION_SAME_AS,
      ...extra.filter((url): url is string => typeof url === 'string' && !url.includes('adi-phone.co.il')),
    ])
  );
}
