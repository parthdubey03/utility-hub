"use client";

import Image from 'next/image';
import { ShieldCheck, BadgeIndianRupee, Clock, Headphones, Star, MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function WhyChooseUs() {
  const t = useTranslations('home.whyUs');

  const reasons = [
    {
      icon: ShieldCheck,
      title: t('reasons.verified.title'),
      description: t('reasons.verified.desc'),
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      icon: BadgeIndianRupee,
      title: t('reasons.pricing.title'),
      description: t('reasons.pricing.desc'),
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      icon: Clock,
      title: t('reasons.response.title'),
      description: t('reasons.response.desc'),
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
    {
      icon: Headphones,
      title: t('reasons.support.title'),
      description: t('reasons.support.desc'),
      color: 'text-sky-600',
      bg: 'bg-sky-50',
    },
    {
      icon: Star,
      title: t('reasons.warranty.title'),
      description: t('reasons.warranty.desc'),
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
    },
    {
      icon: MapPin,
      title: t('reasons.doorstep.title'),
      description: t('reasons.doorstep.desc'),
      color: 'text-rose-600',
      bg: 'bg-rose-50',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div>
            <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
              {t('badge')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {t.rich('title', {
                trusted: (chunks) => <span className="text-blue-600">{chunks}</span>
              })}
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              {t('description')}
            </p>

            <div className="flex items-center gap-6 p-5 bg-white rounded-2xl shadow-sm border border-gray-100">
              <Image
                src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=200"
                alt="Happy customer in Alwar"
                width={64}
                height={64}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div>
                <p className="text-gray-700 text-sm font-medium italic">
                  "{t('testimonial')}"
                </p>
                <p className="text-blue-600 text-xs font-semibold mt-2">- {t('customer')}</p>
              </div>
            </div>
          </div>

          {/* Right - Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map(r => {
              const Icon = r.icon;
              return (
                <div key={r.title} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${r.bg}`}>
                    <Icon className={`w-5 h-5 ${r.color}`} />
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm mb-1.5">{r.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{r.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
