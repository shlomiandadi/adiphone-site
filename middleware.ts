import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { blogTagSpaceRedirectPath, retiredHomeTagRedirectPath } from './lib/blogTagUrl';
import { lookupAliasDestination } from './lib/blogAliasMap';
import { applySeoAgentRedirects } from './seo-agent-apply/middleware';

export async function middleware(request: NextRequest) {
  // Netlify's redirect rules copy a trailing slash onto Location, so
  // /services/website-tadmit/ becomes /services/web-development/ and Next
  // then 308s. This response is produced by the Next middleware edge
  // function, which runs before those rules.
  const pathWithoutSlash = request.nextUrl.pathname.replace(/\/+$/, '') || '/';
  if (pathWithoutSlash === '/services/website-tadmit') {
    const destination = request.nextUrl.clone();
    destination.pathname = '/services/web-development';
    destination.search = request.nextUrl.search;
    const response = NextResponse.redirect(destination, 301);
    // Absolute Location. A relative one is rewritten by the Netlify CDN to
    // keep the request's trailing slash, which makes Next issue a second 308.
    response.headers.set('location', destination.toString());
    response.headers.set('x-tadmit-redirect', 'middleware');
    return response;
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
