import Link from 'next/link';
import Image from 'next/image';
import { Star, ArrowRight } from 'lucide-react';
import { getPopularServices } from '@/services/services.service';

export default async function PopularServices() {
  const popular = await getPopularServices(6);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wide">
              Most Booked
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Popular Services</h2>
          </div>
          <Link
            href="/services"
            className="hidden sm:flex items-center gap-1.5 text-blue-600 font-semibold text-sm hover:gap-2.5 transition-all"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popular.map(service => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-blue-100 transition-all duration-300"
            >
              <div className="relative overflow-hidden h-48">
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
                <div className="flex items-center justify-between">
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
          ))}
        </div>

        <div className="sm:hidden text-center mt-8">
          <Link href="/services" className="inline-flex items-center gap-1.5 text-blue-600 font-semibold text-sm">
            View all services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
