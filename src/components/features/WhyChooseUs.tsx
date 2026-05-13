import { ShieldCheck, BadgeIndianRupee, Clock, Headphones, Star, MapPin } from 'lucide-react';

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Verified Technicians',
    description: 'Every technician undergoes background verification and skill assessment before joining our network.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Transparent Pricing',
    description: 'Upfront pricing before work begins. No hidden charges. You approve the quote before we start.',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    icon: Clock,
    title: 'Fast Response',
    description: 'Same-day service available in most cities. Our technicians reach you within 2 hours of booking.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
  {
    icon: Headphones,
    title: '7-Day Support',
    description: 'Our customer support team is available 7 days a week to help you with any questions or concerns.',
    color: 'text-sky-600',
    bg: 'bg-sky-50',
  },
  {
    icon: Star,
    title: 'Service Warranty',
    description: 'All repairs come with a minimum 3-month warranty. If the issue recurs, we fix it for free.',
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
  },
  {
    icon: MapPin,
    title: 'Doorstep Service',
    description: 'No need to carry your appliance anywhere. We come to your home at your preferred time slot.',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div>
            <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
              Why Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Built for Indian Households. <span className="text-blue-600">Trusted by Thousands.</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              We understand the challenges of finding reliable home service providers in smaller cities. HomeFix brings you verified professionals with fair pricing — every single time.
            </p>

            <div className="flex items-center gap-6 p-5 bg-white rounded-2xl shadow-sm border border-gray-100">
              <img
                src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=200"
                alt="Happy customer"
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div>
                <p className="text-gray-700 text-sm font-medium italic">
                  "The technician was on time, explained everything clearly and fixed my AC in one visit. Much better than local repair shops!"
                </p>
                <p className="text-blue-600 text-xs font-semibold mt-2">— Sunita Agarwal, Indore</p>
              </div>
            </div>
          </div>

          {/* Right — Grid */}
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
