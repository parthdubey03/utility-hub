"use client";

import { Link } from '@/i18n/navigation';
import { CheckCircle, Phone, Clock, ArrowRight, Home, MessageSquare, Calendar } from 'lucide-react';
import { useBookingStore } from '@/store/bookingStore';
import { useTranslations } from 'next-intl';

export default function BookingSuccessPage() {
  const t = useTranslations('booking.success');
  const { lastBookingId, currentBooking } = useBookingStore();

  const steps = [
    { icon: CheckCircle, text: t('steps.received'), done: true },
    { icon: Phone, text: t('steps.technicianCall'), done: false },
    { icon: Clock, text: t('steps.completed'), done: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        {/* Success icon */}
        <div className="relative inline-flex mb-6">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-14 h-14 text-green-500" />
          </div>
          <div className="absolute -top-1 -right-1 w-7 h-7 bg-green-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">✓</span>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          {t('title')}
        </h1>
        <p className="text-gray-500 text-lg mb-2">
          {t('subtitle')}
        </p>
        {lastBookingId && (
          <p className="text-sm text-gray-400 mb-6">
            {t('bookingId')}: <span className="font-semibold text-gray-600">{lastBookingId}</span>
          </p>
        )}

        {currentBooking && (
          <div className="bg-blue-600 rounded-2xl p-6 mb-8 text-white shadow-xl shadow-blue-200 inline-block min-w-[300px]">
            <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-3 opacity-80">Appointment Slot</p>
            <div className="flex items-center justify-center gap-6">
              <div className="flex flex-col items-center gap-1">
                <Calendar className="w-5 h-5 text-blue-200" />
                <span className="text-lg font-bold">
                  {new Date(currentBooking.preferredDate!).toLocaleDateString('en-IN', { 
                    day: 'numeric', 
                    month: 'short', 
                    year: 'numeric' 
                  })}
                </span>
              </div>
              <div className="w-px h-10 bg-blue-500/50" />
              <div className="flex flex-col items-center gap-1">
                <Clock className="w-5 h-5 text-blue-200" />
                <span className="text-lg font-bold">{currentBooking.preferredTime}</span>
              </div>
            </div>
          </div>
        )}

        {/* What happens next */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8 text-left">
          <h2 className="font-bold text-gray-900 mb-5">{t('nextSteps')}</h2>
          <div className="space-y-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="flex items-center gap-4">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${step.done ? 'bg-green-100' : 'bg-blue-50'}`}>
                    <Icon className={`w-5 h-5 ${step.done ? 'text-green-500' : 'text-blue-600'}`} />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${step.done ? 'text-green-700' : 'text-gray-700'}`}>
                      {step.text}
                    </p>
                  </div>
                  {step.done && (
                    <span className="text-xs bg-green-100 text-green-700 font-medium px-2.5 py-1 rounded-full">{t('done')}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Important note */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 mb-8">
          <div className="flex items-start gap-3 text-left">
            <MessageSquare className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-blue-800 font-semibold text-sm mb-1">{t('phoneNote.title')}</p>
              <p className="text-blue-600 text-sm">
                {t('phoneNote.desc')}
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <a
            href="tel:+918888888888"
            className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 font-semibold px-6 py-3 rounded-xl hover:border-blue-300 hover:text-blue-600 transition-colors shadow-sm"
          >
            <Phone className="w-4 h-4" />
            {t('supportCall')}
          </a>
        </div>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
          >
            <Home className="w-4 h-4" /> {t('backToHome')}
          </Link>
          <Link
            href="/services"
            className="flex items-center gap-2 text-blue-600 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors"
          >
            {t('browseServices')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
