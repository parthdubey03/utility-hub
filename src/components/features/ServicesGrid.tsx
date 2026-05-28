"use client";

import { Link } from '../../i18n/navigation';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { mockServices } from '@/mock/services.mock';
import Image from 'next/image';
import { formatCurrency } from '@/utils/format';

const imageMap: Record<string, string> = {
  'ac-repair': '/images/ac-repair.png',
  'refrigerator-repair': '/images/fridge-repair.png',
  'washing-machine-repair': '/images/washing-machine.png',
  'microwave-repair': '/images/microwave-repair.png',
  'led-tv-repair': '/images/tv-repair.png',
  'beauty-salon': '/images/salon-home.png',
  'plumbing': '/images/plumbing.png',
  'electrician': '/images/electrician.png',
};


export default function ServicesGrid() {
  const t = useTranslations('home.services');
  const servicesT = useTranslations('services');

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wide">
            {t('badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            {t('title')}
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            {t('description')}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {mockServices.map((service, idx) => {
            const imagePath = imageMap[service.slug] || '/images/plumbing.png';
            return (
              <Link
                key={service.id}
                href={{ pathname: '/services/[slug]', params: { slug: service.slug } } as any}
                className="group flex flex-col items-center text-center p-6 rounded-3xl border border-slate-100 bg-white hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-200/40 hover:-translate-y-1 active:scale-95 transition-all duration-200 cursor-pointer shadow-sm relative overflow-hidden"
              >
                <div className="w-20 h-20 flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 relative">
                  <Image
                    src={imagePath}
                    alt={servicesT.has(`${service.slug}.title`) ? servicesT(`${service.slug}.title` as any) : service.slug}
                    width={80}
                    height={80}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-[15px] font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug mb-1.5">
                  {servicesT.has(`${service.slug}.title`) ? servicesT(`${service.slug}.title` as any) : service.slug}
                </h3>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-0.5">{t('startingFrom')}</span>
                  <p className="text-sm font-black text-blue-600 group-hover:text-blue-700 transition-colors">
                    {formatCurrency(service.startingPrice)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:gap-3 transition-all"
          >
            {t('viewAll')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
