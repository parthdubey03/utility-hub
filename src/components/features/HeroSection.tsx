"use client";

import { useState } from 'react';
import { useRouter } from '../../i18n/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Search, CheckCircle, Calendar } from 'lucide-react';
import { mockServices } from '@/mock/services.mock';
import { useTranslations } from 'next-intl';

export default function HeroSection() {
  const t = useTranslations('home.hero');
  const commonT = useTranslations('common');
  const whyUsT = useTranslations('home.whyUs');
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<typeof mockServices>([]);
  const router = useRouter();

  const trustBadges = [
    whyUsT('reasons.verified.title'),
    whyUsT('reasons.pricing.title'),
    whyUsT('reasons.warranty.title'),
  ];

  const handleSearch = (val: string) => {
    setQuery(val);
    if (val.length > 1) {
      setSuggestions(
        mockServices.filter(s =>
          s.title.toLowerCase().includes(val.toLowerCase()) ||
          s.description.toLowerCase().includes(val.toLowerCase())
        ).slice(0, 5)
      );
    } else {
      setSuggestions([]);
    }
  };

  const handleSelect = (slug: string) => {
    setQuery('');
    setSuggestions([]);
    router.push({ pathname: '/services/[slug]', params: { slug } } as any);
  };

  return (
    <section className="relative pt-8 pb-12 overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 min-h-[80vh] flex items-center">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-800/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 lg:pt-10 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-500/30 border border-blue-400/30 text-blue-100 text-xs font-medium px-3 py-1.5 rounded-full mb-5">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              {t('badge')}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-5">
              {t('title')}
              <br />
              <span className="text-yellow-300">{t('doneRight')}</span>
              <br />
              <span className="text-blue-200 text-3xl sm:text-4xl lg:text-5xl">{t('inAlwar')}</span>
            </h1>

            <p className="text-blue-100 text-lg leading-relaxed mb-8 max-w-lg">
              {t('description')}
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              {trustBadges.map((badge, i) => (
                <motion.div
                  key={badge}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-1.5 text-blue-100 text-sm"
                >
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  {badge}
                </motion.div>
              ))}
            </div>

            {/* Actions: Search + Book Button */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl w-full">
              <div className="relative flex-1 w-full">
                <div className="flex items-center bg-white rounded-xl shadow-2xl overflow-hidden group focus-within:ring-2 focus-within:ring-white/20 transition-all w-full">
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 text-black ml-3 sm:ml-4 shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onChange={e => handleSearch(e.target.value)}
                    placeholder={t('searchPlaceholder')}
                    className="flex-1 min-w-0 px-2 sm:px-3 py-3 sm:py-4 text-black text-xs sm:text-sm font-medium outline-none placeholder:text-black placeholder:font-normal"
                  />
                  <button
                    onClick={() => query && router.push('/services')}
                    className="bg-blue-600 text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-3 sm:py-4 hover:bg-blue-700 transition-colors shrink-0"
                  >
                    {t('search')}
                  </button>
                </div>

                {suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 bg-white rounded-xl shadow-2xl mt-1 overflow-hidden z-20">
                    {suggestions.map(s => (
                      <button
                        key={s.id}
                        onClick={() => handleSelect(s.slug)}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors text-left"
                      >
                        <span className="text-blue-600 font-medium text-sm">{s.title}</span>
                        <span className="text-gray-400 text-xs ml-auto">from ₹{s.startingPrice}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => router.push('/book')}
                className="bg-yellow-400 text-blue-900 px-6 py-4 rounded-xl font-bold text-sm shadow-xl hover:bg-yellow-300 transition-all flex items-center justify-center gap-2 shrink-0"
              >
                <Calendar className="w-4 h-4" />
                {commonT('bookNow')}
              </button>
            </div>

            <p className="text-blue-300 text-xs mt-3">
              {t('popular')}
            </p>
          </motion.div>

          {/* Right - Image Card */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl h-[500px] w-full relative">
                <Image
                  src="/images/hero-technician.png"
                  alt="Professional home service technician in Alwar"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent rounded-3xl" />

              {/* Active indicator */}
              <div className="absolute top-5 right-5 bg-green-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                {t('activeWorkers')}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
