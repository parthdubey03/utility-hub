import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/5 rounded-full" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-white/5 rounded-full" />
          </div>
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Need a Technician Today?
            </h2>
            <p className="text-blue-200 text-lg max-w-xl mx-auto mb-8">
              Book online in 2 minutes or call us directly. Same-day service available.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/book"
                className="flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
              >
                Book Online <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+918888888888"
                className="flex items-center gap-2 bg-blue-500/30 border border-blue-400/30 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-500/50 transition-colors"
              >
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
