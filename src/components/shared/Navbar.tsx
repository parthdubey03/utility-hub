"use client";

import { useState, useEffect } from 'react';
import { Link, usePathname, useRouter } from '../../i18n/navigation';
import { useParams } from 'next/navigation';
import { Menu, X, Phone, Wrench, Globe, ShoppingBasket } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import { useCartStore } from '@/store/cartStore';
import CartDrawer from '../features/CartDrawer';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const t = useTranslations('common');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();

  const cartItems = useCartStore((state) => state.items);
  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { label: t('home'), href: '/' },
    { label: t('services'), href: '/services' },
    { label: t('bookAService'), href: '/book' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const toggleLocale = () => {
    const nextLocale = locale === 'en' ? 'hi' : 'en';
    router.replace(
      // @ts-expect-error - Dynamic params are required for some routes
      { pathname, params },
      { locale: nextLocale }
    );
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Wrench className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              Utility <span className="text-blue-600">Hub</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href as any}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  pathname === link.href ? 'text-blue-600' : 'text-gray-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA & Locale */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={toggleLocale}
              type="button"
              className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-blue-600 transition-colors uppercase tracking-wider border-r border-gray-200 pr-4"
            >
              <Globe className="w-3.5 h-3.5" />
              {locale === 'en' ? 'हिंदी' : 'English'}
            </button>

            <a
              href="tel:+916367989006"
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+91 63679 89006</span>
            </a>
            
            {/* Desktop Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              type="button"
              className="relative p-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-xl transition-all active:scale-95 flex items-center justify-center shrink-0"
              aria-label="View Cart"
            >
              <ShoppingBasket className="w-6.5 h-6.5 text-gray-750" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-sm animate-in zoom-in duration-200">
                  {cartItemsCount}
                </span>
              )}
            </button>

            <Link
              href="/book"
              className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t('bookNow')}
            </Link>
          </div>

          {/* Mobile Toggle & Locale */}
          <div className="flex items-center gap-1 md:hidden">
            <button
              onClick={toggleLocale}
              type="button"
              className="flex items-center gap-1.5 text-[10px] font-bold text-gray-500 p-2 uppercase tracking-tighter"
            >
              <Globe className="w-3.5 h-3.5" />
              {locale === 'en' ? 'हिंदी' : 'English'}
            </button>
            
            {/* Mobile Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              type="button"
              className="relative p-2 text-gray-600 hover:text-blue-600 active:scale-95 transition-all mr-1 flex items-center justify-center shrink-0"
              aria-label="View Cart"
            >
              <ShoppingBasket className="w-6.5 h-6.5 text-gray-750" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-sm animate-in zoom-in duration-200">
                  {cartItemsCount}
                </span>
              )}
            </button>

            <button
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href as any}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-gray-100">
              <a
                href="tel:+916367989006"
                className="flex items-center gap-2 px-3 py-2.5 text-sm text-gray-600"
              >
                <Phone className="w-4 h-4" />
                +91 63679 89006
              </a>
            </div>
            <Link
              href="/book"
              className="block w-full text-center bg-blue-600 text-white text-sm font-semibold px-4 py-3 rounded-xl mt-4"
            >
              {t('bookNow')}
            </Link>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </nav>
  );
}
