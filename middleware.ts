import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { blogTagSpaceRedirectPath, retiredHomeTagRedirectPath } from './lib/blogTagUrl';
import { lookupAliasDestination } from './lib/blogAliasMap';
import { applySeoAgentRedirects } from './seo-agent-apply/middleware';
import { isLegacyRepairGonePath, LEGACY_REPAIR_GONE_HTML } from './lib/legacyRepairGone';

const PRIMARY_ORIGIN = 'https://topwebstack.co.il';
const OLD_HOSTS = new Set(['adi-phone.co.il', 'www.adi-phone.co.il']);
const OLD_HOST_EXEMPT_EXACT = new Set([
  '/sitemap.xml',
  '/robots.txt',
  '/api/seo-agent/webhook',
  '/api/contact',
  '/api/contact/submit',
  '/api/newsletter',
  '/api/chatbot',
  '/3922d73ad9b882e1ec99f938655295f3.txt',
]);

function isOldHostExemptPath(pathname: string): boolean {
  return OLD_HOST_EXEMPT_EXACT.has(pathname) || pathname.startsWith('/.well-known/');
}

function normalizedHost(request: NextRequest): string {
  const raw = request.headers.get('x-forwarded-host') || request.headers.get('host') || request.nextUrl.hostname;
  return raw.trim().toLowerCase().split(':')[0];
}

export async function middleware(request: NextRequest) {
  if (isLegacyRepairGonePath(request.nextUrl.pathname)) {
    return new NextResponse(LEGACY_REPAIR_GONE_HTML, {
      status: 410,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  const host = normalizedHost(request);
  const retiredTagTo = retiredHomeTagRedirectPath(request.nextUrl.pathname);
  const aliasTo = lookupAliasDestination(request.nextUrl.pathname);
  const tagRedirectPath = blogTagSpaceRedirectPath(request.nextUrl.pathname);

  if (OLD_HOSTS.has(host) && !isOldHostExemptPath(request.nextUrl.pathname)) {
    const targetPath = retiredTagTo || aliasTo || tagRedirectPath || request.nextUrl.pathname;
    const search = retiredTagTo ? '' : request.nextUrl.search;
    return NextResponse.redirect(`${PRIMARY_ORIGIN}${targetPath}${search}`, 301);
  }

  if (host === 'www.topwebstack.co.il') {
    const targetPath = retiredTagTo || aliasTo || tagRedirectPath || request.nextUrl.pathname;
    const search = retiredTagTo ? '' : request.nextUrl.search;
    return NextResponse.redirect(`${PRIMARY_ORIGIN}${targetPath}${search}`, 301);
  }

  if (retiredTagTo) {
    const destination = request.nextUrl.clone();
    destination.pathname = retiredTagTo;
    destination.search = '';
    return NextResponse.redirect(destination, 301);
  }

  if (aliasTo) {
    const destination = request.nextUrl.clone();
    destination.pathname = aliasTo;
    return NextResponse.redirect(destination, 301);
  }

  if (tagRedirectPath) {
    const destination = request.nextUrl.clone();
    destination.pathname = tagRedirectPath;
    return NextResponse.redirect(destination, 301);
  }

  const seoRedirect = await applySeoAgentRedirects(request);
  if (seoRedirect) return seoRedirect;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-adiphone-pathname', request.nextUrl.pathname);
  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  if (request.nextUrl.pathname.startsWith('/api')) {
    response.headers.set('Access-Control-Allow-Origin', '*');
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    response.headers.set(
      'Access-Control-Allow-Headers',
      'X-Requested-With, Content-Type, Authorization, X-SEO-Agent-Signature'
    );

    if (request.method === 'OPTIONS') {
      return new NextResponse(null, {
        status: 200,
        headers: response.headers,
      });
    }
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|images/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
};
