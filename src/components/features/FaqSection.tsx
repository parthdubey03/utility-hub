"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqs = [
  {
    q: 'How do I book a service?',
    a: 'Simply click "Book Now", fill in your details, select your service, and choose a preferred time. A technician will call you to confirm.',
  },
  {
    q: 'Are your technicians verified?',
    a: 'Yes. Every technician on our platform undergoes identity verification, skill testing, and background checks before being onboarded.',
  },
  {
    q: 'What is your pricing model?',
    a: 'We charge a diagnostic visit fee (starts at ₹99) and provide a transparent quote before starting any repair work. You only pay if you approve the quote.',
  },
  {
    q: 'Do you offer a warranty on repairs?',
    a: 'Yes. All repairs come with a minimum 3-month warranty. If the same issue recurs within the warranty period, we fix it at no extra cost.',
  },
  {
    q: 'Which cities do you currently serve?',
    a: 'We currently serve Indore, Bhopal, Jabalpur, Gwalior, Ujjain, Ratlam, Sagar, Dewas, and surrounding areas. We are rapidly expanding.',
  },
  {
    q: 'Can I cancel or reschedule a booking?',
    a: 'Yes, you can reschedule up to 2 hours before your appointment by calling our support team. We will accommodate you at the earliest available slot.',
  },
  {
    q: 'How do I pay for the service?',
    a: 'You can pay cash to the technician after the job is completed. Online payment options (UPI, card) will be available soon.',
  },
  {
    q: 'What if I am not satisfied with the service?',
    a: 'Customer satisfaction is our priority. If you are unhappy, contact us within 24 hours and we will send another technician at no extra charge.',
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wide">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500">
            Have questions? We have answers.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <span className="font-medium text-gray-800 text-sm pr-4">{faq.q}</span>
                <ChevronDown
                  className={cn(
                    'w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200',
                    openIdx === idx && 'rotate-180 text-blue-600'
                  )}
                />
              </button>
              {openIdx === idx && (
                <div className="px-5 pb-4">
                  <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
