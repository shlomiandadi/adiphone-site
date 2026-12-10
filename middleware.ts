import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { blogTagSpaceRedirectPath, retiredHomeTagRedirectPath } from './lib/blogTagUrl';
import { lookupAliasDestination } from './lib/blogAliasMap';
import { applySeoAgentRedirects } from './seo-agent-apply/middleware';
import { isLegacyRepairGonePath, LEGACY_REPAIR_GONE_HTML } from './lib/legacyRepairGone';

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

  const retiredTagTo = retiredHomeTagRedirectPath(request.nextUrl.pathname);
  if (retiredTagTo) {
    const destination = request.nextUrl.clone();
    destination.pathname = retiredTagTo;
    destination.search = '';
    return NextResponse.redirect(destination, 301);
  }

  const aliasTo = lookupAliasDestination(request.nextUrl.pathname);
  if (aliasTo) {
    const destination = request.nextUrl.clone();
    destination.pathname = aliasTo;
    return NextResponse.redirect(destination, 301);
  }

  const tagRedirectPath = blogTagSpaceRedirectPath(request.nextUrl.pathname);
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
