import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, CheckCircle, ChevronDown, ArrowLeft, Phone, Clock, Shield, BadgeIndianRupee } from 'lucide-react';
import { Service } from '../types';
import { ServiceService } from '../services/service.service';
import { mockTestimonials } from '../mock/testimonials.mock';
import { cn } from '../lib/cn';

const pricingPlans = [
  { name: 'Basic', desc: 'Inspection + minor fix', price: null, suffix: 'Starting price', cta: 'Book Basic' },
  { name: 'Standard', desc: 'Full service + parts if needed', price: null, suffix: '+ parts extra', cta: 'Book Standard', popular: true },
  { name: 'Premium', desc: 'Priority service + warranty', price: null, suffix: 'All inclusive', cta: 'Book Premium' },
];

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    ServiceService.getServiceBySlug(slug).then(res => {
      if (res.success && res.data) setService(res.data);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-500 text-sm">Loading service details...</p>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Service not found.</p>
          <Link to="/services" className="text-blue-600 font-medium">Back to Services</Link>
        </div>
      </div>
    );
  }

  const plans = pricingPlans.map((p, i) => ({
    ...p,
    price: service.startingPrice + i * 100,
  }));

  const reviews = mockTestimonials.filter(t =>
    t.serviceType.toLowerCase().includes(service.category.split('-')[0])
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Banner */}
      <div className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
        <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 max-w-7xl mx-auto left-0 right-0">
          <Link to="/services" className="flex items-center gap-1.5 text-white/80 text-sm mb-3 hover:text-white transition-colors w-fit">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </Link>
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white">{service.title}</h1>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1 bg-white/20 rounded-full px-2.5 py-1">
                  <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  <span className="text-white text-sm font-semibold">{service.rating}</span>
                  <span className="text-white/70 text-xs">({service.reviewCount.toLocaleString()} reviews)</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => navigate(`/book?service=${service.slug}`)}
              className="bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
            >
              Book Now — from ₹{service.startingPrice}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-3">About This Service</h2>
              <p className="text-gray-600 leading-relaxed">{service.longDescription}</p>
            </div>

            {/* Inclusions */}
            {service.serviceInclusions && service.serviceInclusions.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">What's Included</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.serviceInclusions.map(inc => (
                    <div key={inc} className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                      <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                      <span className="text-gray-700 text-sm">{inc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Common Issues */}
            {service.commonIssues && service.commonIssues.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Common Issues We Fix</h2>
                <div className="flex flex-wrap gap-2">
                  {service.commonIssues.map(issue => (
                    <span key={issue} className="bg-blue-50 text-blue-700 text-sm px-3 py-1.5 rounded-full font-medium">
                      {issue}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Why Choose Us mini */}
            <div className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-2xl p-6 border border-blue-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Why Book With HomeFix?</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: Shield, label: 'Verified Technicians', color: 'text-blue-600' },
                  { icon: BadgeIndianRupee, label: 'Transparent Pricing', color: 'text-green-600' },
                  { icon: Clock, label: 'Same-Day Service', color: 'text-orange-600' },
                  { icon: Phone, label: '7-Day Support', color: 'text-sky-600' },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-3">
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                    <span className="text-gray-700 text-sm font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            {service.faqItems && service.faqItems.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">FAQ</h2>
                <div className="space-y-3">
                  {service.faqItems.map((faq, idx) => (
                    <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden">
                      <button
                        onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                        className="w-full flex items-center justify-between p-4 text-left"
                      >
                        <span className="font-medium text-gray-800 text-sm pr-4">{faq.question}</span>
                        <ChevronDown className={cn('w-4 h-4 text-gray-400 shrink-0 transition-transform', openFaqIdx === idx && 'rotate-180')} />
                      </button>
                      {openFaqIdx === idx && (
                        <div className="px-4 pb-4">
                          <p className="text-gray-500 text-sm">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            {reviews.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Customer Reviews</h2>
                <div className="space-y-4">
                  {reviews.map(r => (
                    <div key={r.id} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center gap-3 mb-2">
                        {r.image ? (
                          <img src={r.image} alt={r.customerName} className="w-9 h-9 rounded-full object-cover" />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                            {r.customerName[0]}
                          </div>
                        )}
                        <div>
                          <p className="font-semibold text-gray-800 text-sm">{r.customerName}</p>
                          <div className="flex gap-0.5 mt-0.5">
                            {[1,2,3,4,5].map(i => (
                              <Star key={i} className={`w-3 h-3 ${i <= r.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'}`} />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm">"{r.comment}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar — Pricing */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-20">
              <div className="p-5 border-b border-gray-100">
                <h3 className="font-bold text-gray-900 text-lg">Choose a Plan</h3>
                <p className="text-gray-400 text-sm mt-1">Pick what suits your need</p>
              </div>
              <div className="p-4 space-y-3">
                {plans.map(plan => (
                  <div
                    key={plan.name}
                    className={cn(
                      'relative p-4 rounded-xl border-2 cursor-pointer transition-all',
                      plan.popular
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-100 hover:border-blue-200'
                    )}
                    onClick={() => navigate(`/book?service=${service.slug}`)}
                  >
                    {plan.popular && (
                      <span className="absolute -top-2.5 left-4 bg-blue-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                        Most Popular
                      </span>
                    )}
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-gray-900">{plan.name}</p>
                        <p className="text-gray-500 text-xs mt-0.5">{plan.desc}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-blue-600 text-lg">₹{plan.price}</p>
                        <p className="text-gray-400 text-xs">{plan.suffix}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 pt-0">
                <button
                  onClick={() => navigate(`/book?service=${service.slug}`)}
                  className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Book This Service
                </button>
                <p className="text-center text-xs text-gray-400 mt-2">No advance payment required</p>
              </div>
            </div>

            {/* Quick contact */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <p className="font-semibold text-gray-800 mb-3 text-sm">Have questions?</p>
              <a
                href="tel:+918888888888"
                className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
              >
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-blue-600 font-bold text-sm">+91 88888 88888</p>
                  <p className="text-gray-400 text-xs">Mon–Sun, 8 AM – 9 PM</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
