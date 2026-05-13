import { Link } from 'react-router-dom';
import { Search, CalendarCheck, Phone, CheckCircle } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: Search,
    title: 'Select a Service',
    description: 'Browse our services and select what you need — AC repair, plumbing, cleaning, and more.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  {
    step: '02',
    icon: CalendarCheck,
    title: 'Book Your Slot',
    description: 'Fill in your address, preferred date & time, and describe the issue. Takes under 2 minutes.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
  },
  {
    step: '03',
    icon: Phone,
    title: 'Technician Contacts You',
    description: 'A verified technician will call you to confirm the appointment and clarify any details.',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
  },
  {
    step: '04',
    icon: CheckCircle,
    title: 'Service Completed',
    description: 'Sit back and relax while your technician completes the job with warranty on all work.',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wide">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            How It Works
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Getting a technician at your home is now as easy as ordering food online.
          </p>
        </div>

        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-200 via-orange-200 via-teal-200 to-green-200" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.step} className="relative text-center">
                  <div className="flex flex-col items-center">
                    <div className={`relative z-10 w-20 h-20 rounded-2xl border-2 flex items-center justify-center mb-5 shadow-sm ${step.bg} ${step.border}`}>
                      <Icon className={`w-8 h-8 ${step.color}`} />
                      <span className={`absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center ${step.color.replace('text-', 'bg-').replace('-600', '-600')}`}
                        style={{ background: step.color.includes('blue') ? '#2563eb' : step.color.includes('orange') ? '#ea580c' : step.color.includes('teal') ? '#0d9488' : '#16a34a' }}
                      >
                        {idx + 1}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/book"
            className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
          >
            Book a Service Now
          </Link>
          <p className="text-gray-400 text-sm mt-3">No registration required • Book in 2 minutes</p>
        </div>
      </div>
    </section>
  );
}
