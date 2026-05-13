"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

export default function FaqSection() {
  const t = useTranslations('faq');
  const [openIdx, setOpenIdx] = useState<string | null>('howToBook');

  const faqKeys = [
    'howToBook',
    'verified',
    'pricing',
    'warranty',
    'cities',
    'cancel',
    'payment',
    'satisfaction'
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wide">
            {t('badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            {t('title')}
          </h2>
          <p className="text-gray-500">
            {t('subtitle')}
          </p>
        </div>

        <div className="space-y-3">
          {faqKeys.map((key) => (
            <div key={key} className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenIdx(openIdx === key ? null : key)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <span className="font-medium text-gray-800 text-sm pr-4">{t(`items.${key}.q` as any)}</span>
                <ChevronDown
                  className={cn(
                    'w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200',
                    openIdx === key && 'rotate-180 text-blue-600'
                  )}
                />
              </button>
              {openIdx === key && (
                <div className="px-5 pb-4">
                  <p className="text-gray-500 text-sm leading-relaxed">{t(`items.${key}.a` as any)}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
