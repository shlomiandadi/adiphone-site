/** Legacy cellular-repair URLs from the previous site. These must return 410 Gone. */

export const LEGACY_REPAIR_PREFIXES = [
  '/a-cellular-lab-in-haifa',
  '/a-cellular-lab-in-hadera',
  '/galaxy-screen-replacement',
  '/galaxy-5-screen-replacement',
  '/replacing-a-charging-socket',
  '/screen-repair',
  '/electronic-components',
  '/feed',
  '/wp-content',
  '/wp-admin',
  '/wp-includes',
  '/wp-json',
  '/wp-login.php',
  '/xmlrpc.php',
] as const;

/** Root-only legacy WordPress taxonomy paths that must return 410 Gone. */
export const LEGACY_ROOT_ONLY_PREFIXES = ['/category', '/tag'] as const;

/** Repair slugs that only existed as top-level paths on the old site. */
export const LEGACY_REPAIR_SLUG_MARKERS = [
  'cellular-lab',
  'screen-replacement',
  'charging-socket',
  'battery-replacement',
] as const;

/** First path segments that belong to the current site — never 410 these. */
const LIVE_ROOT_SEGMENTS = new Set([
  '_next',
  'api',
  'admin',
  'services',
  'blog',
  'portfolio',
  'faq',
  'about',
  'contact',
  'pricing',
  'check',
  'privacy-policy',
  'terms',
  'accessibility-statement',
  'data-deletion',
  'thank-you',
  'images',
  'brand',
  'static',
]);

function normalizePathname(pathname: string): string {
  let path = pathname.split('?')[0].split('#')[0] || '/';
  try {
    path = decodeURIComponent(path);
  } catch {
    // keep raw path if it is not valid URI encoding
  }
  path = path.toLowerCase();
  if (path.length > 1) path = path.replace(/\/+$/, '');
  return path || '/';
}

export function isLegacyRepairGonePath(pathname: string): boolean {
  const path = normalizePathname(pathname);
  if (path === '/') return false;

  const segments = path.split('/').filter(Boolean);
  const root = segments[0] || '';
  if (LIVE_ROOT_SEGMENTS.has(root)) return false;

  for (const prefix of LEGACY_REPAIR_PREFIXES) {
    if (path === prefix || path.startsWith(`${prefix}/`) || path.startsWith(`${prefix}-`)) {
      return true;
    }
  }

  for (const prefix of LEGACY_ROOT_ONLY_PREFIXES) {
    if (path === prefix || path.startsWith(`${prefix}/`)) {
      return true;
    }
  }

  return segments.some((segment) =>
    LEGACY_REPAIR_SLUG_MARKERS.some((marker) => segment.includes(marker))
  );
}

export const LEGACY_REPAIR_GONE_HTML = `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>העמוד הוסר | Top Webstack</title>
</head>
<body style="margin:0;font-family:system-ui,sans-serif;background:#f9fafb;color:#111827;">
  <main style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:2rem;text-align:center;">
    <div style="max-width:28rem;">
      <p style="font-size:0.875rem;letter-spacing:0.04em;color:#6b7280;">410 Gone</p>
      <h1 style="font-size:1.75rem;margin:0.75rem 0;">העמוד הזה כבר לא קיים</h1>
      <p style="line-height:1.7;color:#4b5563;">
        Top Webstack היא סוכנות לבניית וקידום אתרים. תכני המעבדה הסלולרית מהאתר הקודם הוסרו לצמיתות.
      </p>
      <p style="margin-top:1.5rem;">
        <a href="/" style="color:#1d4ed8;">חזרה לעמוד הבית</a>
        ·
        <a href="/contact" style="color:#1d4ed8;">צור קשר</a>
      </p>
    </div>
  </main>
</body>
</html>`;
