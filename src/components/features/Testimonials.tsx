"use client";

import Image from 'next/image';
import { Star, Quote } from 'lucide-react';
import { mockTestimonials } from '../../mock/testimonials.mock';
import { useTranslations } from 'next-intl';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          className={`w-4 h-4 ${i <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'}`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const t = useTranslations('testimonials');

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-white/10 text-blue-100 text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wide">
            {t('badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            {t('title')}
          </h2>
          <p className="text-blue-200 max-w-lg mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockTestimonials.map(t => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-6 shadow-lg relative flex flex-col"
            >
              <Quote className="w-8 h-8 text-blue-100 absolute top-5 right-5" />

              <div className="flex items-center gap-3 mb-4">
                {t.image ? (
                  <Image
                    src={t.image}
                    alt={t.customerName}
                    width={44}
                    height={44}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                    {t.customerName[0]}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.customerName}</p>
                  <p className="text-gray-400 text-xs">Alwar, Rajasthan</p>
                </div>
              </div>

              <StarRating rating={t.rating} />

              <p className="text-gray-600 text-sm leading-relaxed mt-3 flex-1">
                "{t.comment}"
              </p>

              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs bg-blue-50 text-blue-600 font-medium px-2.5 py-1 rounded-full">
                  {t.serviceType}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(t.date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
