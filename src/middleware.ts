import { NextResponse } from 'next/server';
import { EXTERNAL_REDIRECTS, IMPACT_PARAMS } from '@/constants';

const Middleware = (req) => {
  const externalRedirect = EXTERNAL_REDIRECTS[req.nextUrl.pathname.slice(1)];
  if (typeof externalRedirect !== 'string' || IMPACT_PARAMS.some((p) => req.nextUrl.searchParams.has(p)) || req.cookies.get('impactBounce')) return NextResponse.next();
  const redirect = NextResponse.redirect(externalRedirect, 302);
  redirect.cookies.set('impactBounce', '1', { maxAge: 300, path: '/' });
  return redirect;
};

export const config = {
  matcher: ['/:slug', '/:lang/:slug'],
};

export default Middleware;
