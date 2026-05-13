import Link from 'next/link';
import { AirVent, Refrigerator, WashingMachine, Microwave, Tv, Scissors, Wrench, Zap, Sparkles, ArrowRight } from 'lucide-react';
import { getServices } from '@/services/services.service';

const iconMap: Record<string, React.ElementType> = {
  AirVent, Refrigerator, WashingMachine, Microwave, Tv, Scissors, Wrench, Zap, Sparkles,
};

const bgColors = [
  'bg-blue-50 group-hover:bg-blue-100',
  'bg-cyan-50 group-hover:bg-cyan-100',
  'bg-teal-50 group-hover:bg-teal-100',
  'bg-orange-50 group-hover:bg-orange-100',
  'bg-slate-50 group-hover:bg-slate-100',
  'bg-rose-50 group-hover:bg-rose-100',
  'bg-sky-50 group-hover:bg-sky-100',
  'bg-amber-50 group-hover:bg-amber-100',
  'bg-green-50 group-hover:bg-green-100',
];

const iconColors = [
  'text-blue-600',
  'text-cyan-600',
  'text-teal-600',
  'text-orange-600',
  'text-slate-600',
  'text-rose-500',
  'text-sky-600',
  'text-amber-600',
  'text-green-600',
];

export default async function ServicesGrid() {
  const services = await getServices();

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wide">
            All Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            What Can We Help You With?
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            From appliance repair to home cleaning — professional technicians at your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] || Wrench;
            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group flex flex-col items-center text-center p-5 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 transition-colors duration-200 ${bgColors[idx % bgColors.length]}`}>
                  <Icon className={`w-7 h-7 transition-transform duration-200 group-hover:scale-110 ${iconColors[idx % iconColors.length]}`} />
                </div>
                <h3 className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors leading-tight">
                  {service.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1">from ₹{service.startingPrice}</p>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:gap-3 transition-all"
          >
            View all services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
