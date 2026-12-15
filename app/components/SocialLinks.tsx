import { PUBLISHED_SOCIAL_NAV_LINKS, type SocialNetworkId } from '../../lib/social';

const SOCIAL_SYMBOL_IDS: Record<string, string> = {
  facebook: 'social-facebook',
  instagram: 'social-instagram',
  youtube: 'social-youtube',
  tiktok: 'social-tiktok',
  linkedin: 'social-linkedin',
  x: 'social-x',
  whatsapp: 'social-whatsapp',
};

function SocialSvg({ name }: { name: SocialNetworkId }) {
  const symbolId = SOCIAL_SYMBOL_IDS[name] || 'social-default';
  return (
    <svg width={22} height={22} aria-hidden="true">
      <use href={`/images/tech-sprite.svg#${symbolId}`} />
    </svg>
  );
}

const VARIANT_CLASS = {
  footer:
    'text-gray-400 hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900',
  contact:
    'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 focus-visible:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-800',
} as const;

export function SocialIconLink({
  name,
  href,
  label,
  variant,
}: {
  name: SocialNetworkId;
  href: string;
  label: string;
  variant: 'footer' | 'contact';
}) {
  return (
    <a
      href={href}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${VARIANT_CLASS[variant]}`}
      target="_blank"
      rel="noopener noreferrer me"
      aria-label={label}
    >
      <SocialSvg name={name} />
    </a>
  );
}

export default function SocialLinks({ variant }: { variant: 'footer' | 'contact' }) {
  return (
    <nav aria-label="רשתות חברתיות" className="flex flex-wrap items-center gap-1">
      {PUBLISHED_SOCIAL_NAV_LINKS.map((link) => (
        <SocialIconLink
          key={link.id}
          name={link.icon}
          href={link.url}
          label={link.labelHe}
          variant={variant}
        />
      ))}
    </nav>
  );
}
