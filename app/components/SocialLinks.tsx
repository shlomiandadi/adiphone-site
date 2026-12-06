import { PUBLISHED_SOCIAL_NAV_LINKS, type SocialNetworkId } from '../../lib/social';

const ICON = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

function SocialSvg({ name }: { name: SocialNetworkId }) {
  if (name === 'facebook') {
    return (
      <svg {...ICON}>
        <path d="M14 8h2.5V5h-2.5A3.5 3.5 0 0 0 10.5 8.5V11H8v3h2.5v7h3v-7H16l.5-3H13.5V8.8c0-.44.36-.8.8-.8H16" />
      </svg>
    );
  }
  if (name === 'instagram') {
    return (
      <svg {...ICON}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="3.75" />
        <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === 'youtube') {
    return (
      <svg {...ICON}>
        <rect x="2.5" y="6" width="19" height="12" rx="3.5" />
        <path d="M10.5 9.5v5l5-2.5-5-2.5z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === 'tiktok') {
    return (
      <svg {...ICON}>
        <path d="M14 4v10.2a3.8 3.8 0 1 1-3.2-3.75" />
        <path d="M14 7.2c1.4 1.7 3.2 2.6 5.2 2.8" />
      </svg>
    );
  }
  if (name === 'linkedin') {
    return (
      <svg {...ICON}>
        <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="2.25" />
        <circle cx="8.35" cy="9.1" r="1.05" fill="currentColor" stroke="none" />
        <path d="M8.35 11.2v5.3" />
        <path d="M11.55 16.5v-3.55c0-1.05.85-1.9 1.9-1.9s1.9.85 1.9 1.9v3.55" />
      </svg>
    );
  }
  if (name === 'x') {
    return (
      <svg {...ICON}>
        <path d="M5 5l14 14M19 5L5 19" />
      </svg>
    );
  }
  if (name === 'whatsapp') {
    return (
      <svg {...ICON}>
        <path d="M5.4 18.6 6 15.2A7.5 7.5 0 1 1 8.8 17.4z" />
        <path d="M9 10.4c.2-.5.4-.5.7-.5h.4c.2 0 .4.1.5.4l.5 1.2c.1.2 0 .4-.1.6l-.4.5c-.1.1-.1.3 0 .5.4.7 1.1 1.4 1.8 1.8.2.1.4.1.5 0l.5-.4c.2-.2.4-.2.6-.1l1.2.5c.3.1.4.3.4.5v.4c0 .3 0 .5-.5.7-.4.2-1.1.4-2.2 0-1.2-.4-2.6-1.5-3.6-2.8-1-1.2-1.6-2.5-1.8-3.5-.2-.9 0-1.5.2-1.8z" />
      </svg>
    );
  }
  return (
    <svg {...ICON}>
      <path d="M5.4 18.6 6 15.2A7.5 7.5 0 1 1 8.8 17.4z" />
      <path d="M16.2 8.2c.8.7 1.3 1.7 1.3 2.8 0 1.1-.5 2.1-1.3 2.8M14.6 9.6c.4.4.6.9.6 1.4s-.2 1-.6 1.4" />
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
