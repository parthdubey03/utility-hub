import { type NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { updateSession } from '@/utils/supabase/middleware';

const intlMiddleware = createMiddleware(routing);

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    if (pathname !== '/admin/login') {
      const adminSession = request.cookies.get('admin_session');
      if (!adminSession) {
        return NextResponse.redirect(new URL('/admin/login', request.url));
      }
    }
    // Skip internationalization for admin routes
    await updateSession(request);
    return NextResponse.next();
  }

  // Update the session first
  await updateSession(request);
  
  // Then run the intl middleware
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    // Enable a redirect to a matching locale at the root
    '/',
    // Set a cookie to remember the previous locale for
    // all requests that have a locale prefix
    '/(hi|en)/:path*',
    // Admin routes
    '/admin/:path*',
    // Enable redirects that add missing locales
    '/((?!api|_next|_vercel|admin|.*\\..*).*)'
  ]
};
