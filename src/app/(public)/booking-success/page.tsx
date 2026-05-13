"use client";

import Link from 'next/link';
import { CheckCircle, Phone, Clock, ArrowRight, Home, MessageSquare } from 'lucide-react';
import { useBookingStore } from '@/store/bookingStore';

const steps = [
  { icon: CheckCircle, text: 'Booking request received', done: true },
  { icon: Phone, text: 'Technician will call you within 30 minutes', done: false },
  { icon: Clock, text: 'Service completed at your preferred time', done: false },
];

export default function BookingSuccessPage() {
  const { lastBookingId } = useBookingStore();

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
          Booking Confirmed!
        </h1>
        <p className="text-gray-500 text-lg mb-2">
          Your service request has been received successfully.
        </p>
        {lastBookingId && (
          <p className="text-sm text-gray-400 mb-8">
            Booking ID: <span className="font-semibold text-gray-600">{lastBookingId}</span>
          </p>
        )}

        {/* What happens next */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8 text-left">
          <h2 className="font-bold text-gray-900 mb-5">What happens next?</h2>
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
                    <span className="text-xs bg-green-100 text-green-700 font-medium px-2.5 py-1 rounded-full">Done</span>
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
              <p className="text-blue-800 font-semibold text-sm mb-1">Keep your phone handy</p>
              <p className="text-blue-600 text-sm">
                Our assigned technician will call you on the number provided to confirm the appointment and discuss any specifics.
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
            Call Support: +91 88888 88888
          </a>
        </div>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
          >
            <Home className="w-4 h-4" /> Back to Home
          </Link>
          <Link
            href="/services"
            className="flex items-center gap-2 text-blue-600 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors"
          >
            Browse More Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
