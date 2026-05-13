"use client";

import { Link } from '../../i18n/navigation';
import NextLink from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Wrench, CheckCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';

const serviceLinks = [
  { slug: 'ac-repair-service', href: '/services/ac-repair-service' },
  { slug: 'refrigerator-repair', href: '/services/refrigerator-repair' },
  { slug: 'washing-machine-repair', href: '/services/washing-machine-repair' },
  { slug: 'electrician-services', href: '/services/electrician-services' },
  { slug: 'plumbing-services', href: '/services/plumbing-services' },
  { slug: 'home-cleaning', href: '/services/home-cleaning' },
];

export default function Footer() {
  const t = useTranslations('common.footer');
  const commonT = useTranslations('common');
  const servicesT = useTranslations('services');

  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Wrench className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Utility <span className="text-blue-400">Hub</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              {t('reliable')}
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t('ourServices')}</h3>
            <ul className="space-y-2">
              {serviceLinks.map(s => (
                <li key={s.href}>
                  <Link href={s.href as any} className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                    {servicesT(`${s.slug}.title` as any)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t('whyChooseUs')}</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              We provide professional repair and maintenance services for your home and office. Licensed, insured, and background-checked technicians only.
            </p>
            <div className="flex items-center gap-2 text-blue-400 text-sm font-medium">
              <CheckCircle className="w-4 h-4" /> 100% Satisfaction Guarantee
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t('contactUs')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-gray-300">+91 88888 88888</p>
                  <p className="text-xs text-gray-500">Mon–Sun, 8 AM – 9 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <p className="text-sm text-gray-300">{t('supportEmail')}</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <p className="text-sm text-gray-300">Alwar, Rajasthan</p>
              </li>
            </ul>
            <Link
              href="/book"
              className="mt-5 inline-block bg-blue-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {commonT('bookAService')}
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">{t('rights')}</p>
          <div className="flex gap-5">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">{t('privacy')}</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">{t('terms')}</a>
            <NextLink href="/admin" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">{t('admin')}</NextLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
