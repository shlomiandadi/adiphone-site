/**
 * Single-hop 301 for the retired /services/website-tadmit URL.
 * Netlify's redirect rules copy a trailing slash from the request onto Location,
 * and Next then 308s that slash away. An edge function runs first and can point
 * both variants at the exact canonical path.
 */
const CANONICAL_ORIGINS = new Set([
  'adi-phone.co.il',
  'www.adi-phone.co.il',
  'topwebstack.co.il',
  'www.topwebstack.co.il',
]);

export default function websiteTadmitRedirect(request) {
  const incoming = new URL(request.url);
  const targetOrigin = CANONICAL_ORIGINS.has(incoming.hostname.toLowerCase())
    ? 'https://topwebstack.co.il'
    : incoming.origin;
  const target = new URL('/services/web-development', targetOrigin);
  target.search = incoming.search;
  const response = Response.redirect(target.toString(), 301);
  const headers = new Headers(response.headers);
  headers.set('x-tadmit-redirect', 'edge');
  return new Response(null, { status: 301, headers });
}

export const config = {
  path: ['/services/website-tadmit', '/services/website-tadmit/'],
};
