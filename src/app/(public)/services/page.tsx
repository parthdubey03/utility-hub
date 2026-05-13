"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Star } from 'lucide-react';
import { getServices } from '@/services/services.service';
import { Service, ServiceCategory } from '@/types';

const categoryLabels: Record<ServiceCategory | 'all', string> = {
  all: 'All Services',
  'ac-repair': 'AC Repair',
  'refrigerator-repair': 'Refrigerator',
  'washing-machine-repair': 'Washing Machine',
  'microwave-repair': 'Microwave',
  'led-tv-repair': 'LED TV',
  'beauty-salon': 'Beauty',
  plumbing: 'Plumbing',
  electrician: 'Electrician',
  'home-cleaning': 'Cleaning',
};

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServices().then(res => {
      setServices(res);
      setLoading(false);
    });
  }, []);

  const filtered = services.filter(s => {
    const matchCat = activeCategory === 'all' || s.category === activeCategory;
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 py-14 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">Our Services</h1>
          <p className="text-blue-200 mb-8">Professional technicians for every home need</p>
          <div className="max-w-lg mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search services..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl text-gray-800 text-sm outline-none shadow-lg"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {(Object.keys(categoryLabels) as Array<ServiceCategory | 'all'>).map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>

        {/* Results count */}
        {!loading && (
          <p className="text-sm text-gray-500 mb-6">
            Showing <span className="font-semibold text-gray-800">{filtered.length}</span> services
          </p>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-80 animate-pulse border border-gray-100" />
            ))
          ) : (
            filtered.map(service => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-blue-100 transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/95 rounded-full px-2.5 py-1">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-semibold text-gray-800">{service.rating}</span>
                    <span className="text-xs text-gray-500">({service.reviewCount.toLocaleString()})</span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-1.5 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{service.description}</p>

                  {service.serviceInclusions && service.serviceInclusions.length > 0 && (
                    <div className="mb-4 space-y-1">
                      {service.serviceInclusions.slice(0, 3).map(inc => (
                        <div key={inc} className="flex items-center gap-1.5 text-xs text-gray-500">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                          {inc}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                    <div>
                      <span className="text-xs text-gray-400">Starting from</span>
                      <p className="text-blue-600 font-bold text-lg">₹{service.startingPrice}</p>
                    </div>
                    <span className="bg-blue-50 text-blue-600 text-xs font-semibold px-3 py-1.5 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      Book Now
                    </span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No services found for "{search}"</p>
            <button onClick={() => { setSearch(''); setActiveCategory('all'); }} className="mt-3 text-blue-600 font-medium text-sm">
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
