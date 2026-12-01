/**
 * Single-hop 301 for the retired /services/website-tadmit URL.
 * Netlify's redirect rules copy a trailing slash from the request onto Location,
 * and Next then 308s that slash away. An edge function runs first and can point
 * both variants at the exact canonical path.
 */
export default function websiteTadmitRedirect(request) {
  const incoming = new URL(request.url);
  const target = new URL('/services/web-development', incoming.origin);
  target.search = incoming.search;
  const response = Response.redirect(target.toString(), 301);
  const headers = new Headers(response.headers);
  headers.set('x-tadmit-redirect', 'edge');
  return new Response(null, { status: 301, headers });
}

export const config = {
  path: ['/services/website-tadmit', '/services/website-tadmit/'],
};
