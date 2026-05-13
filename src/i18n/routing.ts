import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'hi'],

  // Used when no locale matches
  defaultLocale: 'en',
  
  // Localized pathnames (optional)
  pathnames: {
    '/': '/',
    '/services': '/services',
    '/services/[slug]': '/services/[slug]',
    '/book': '/book',
    '/booking-success': '/booking-success'
  }
});

// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const {Link, redirect, usePathname, useRouter, getPathname} =
  createNavigation(routing);
