"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Search, CheckCircle } from 'lucide-react';
import { mockServices } from '@/mock/services.mock';

const stats = [
  { value: '50,000+', label: 'Happy Customers' },
  { value: '500+', label: 'Verified Technicians' },
  { value: '4.8★', label: 'Average Rating' },
  { value: '30 Min', label: 'Avg. Response Time' },
];

const trustBadges = ['Verified Technicians', 'Transparent Pricing', '6-Month Warranty'];

export default function HeroSection() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<typeof mockServices>([]);
  const router = useRouter();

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
    router.push(`/services/${slug}`);
  };

  return (
    <section className="relative pt-16 overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 min-h-[92vh] flex items-center">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-800/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-500/30 border border-blue-400/30 text-blue-100 text-xs font-medium px-3 py-1.5 rounded-full mb-5">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              Trusted by 50,000+ households
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-5">
              Home Services
              <br />
              <span className="text-yellow-300">Done Right.</span>
              <br />
              <span className="text-blue-200 text-3xl sm:text-4xl lg:text-5xl">At Your Doorstep.</span>
            </h1>

            <p className="text-blue-100 text-lg leading-relaxed mb-8 max-w-lg">
              Book verified technicians for AC, appliance repairs, plumbing, electrical and more — at transparent, upfront pricing. No surprises.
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

            {/* Search Bar */}
            <div className="relative max-w-lg">
              <div className="flex items-center bg-white rounded-xl shadow-2xl overflow-hidden">
                <Search className="w-5 h-5 text-gray-400 ml-4 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={e => handleSearch(e.target.value)}
                  placeholder="Search services (AC, plumber, cleaning...)"
                  className="flex-1 px-3 py-4 text-gray-800 text-sm outline-none placeholder-gray-400"
                />
                <button
                  onClick={() => query && router.push('/services')}
                  className="bg-blue-600 text-white text-sm font-semibold px-5 py-4 hover:bg-blue-700 transition-colors"
                >
                  Search
                </button>
              </div>

              {suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white rounded-xl shadow-2xl mt-1 overflow-hidden z-10">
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

            <p className="text-blue-300 text-xs mt-3">
              Popular: AC Repair, Electrician, Plumbing, Home Cleaning
            </p>
          </motion.div>

          {/* Right — Stats + Image Card */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl h-[500px] w-full relative">
                <Image
                  src="https://images.pexels.com/photos/4316036/pexels-photo-4316036.jpeg?auto=compress&cs=tinysrgb&w=700"
                  alt="Professional home service technician"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent rounded-3xl" />

              {/* Floating stat card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-xl">
                <div className="grid grid-cols-4 gap-3">
                  {stats.map(s => (
                    <div key={s.label} className="text-center">
                      <p className="text-blue-600 font-bold text-lg leading-none">{s.value}</p>
                      <p className="text-gray-500 text-xs mt-1 leading-tight">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active indicator */}
              <div className="absolute top-5 right-5 bg-green-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                Technicians Active Now
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile Stats */}
        <div className="lg:hidden mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map(s => (
            <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
              <p className="text-white font-bold text-xl">{s.value}</p>
              <p className="text-blue-200 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
