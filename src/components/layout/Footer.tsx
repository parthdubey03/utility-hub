import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Wrench } from 'lucide-react';

const services = [
  { label: 'AC Repair & Service', href: '/services/ac-repair-service' },
  { label: 'Refrigerator Repair', href: '/services/refrigerator-repair' },
  { label: 'Washing Machine Repair', href: '/services/washing-machine-repair' },
  { label: 'Electrician Services', href: '/services/electrician-services' },
  { label: 'Plumbing Services', href: '/services/plumbing-services' },
  { label: 'Home Cleaning', href: '/services/home-cleaning' },
];

const cities = ['Indore', 'Bhopal', 'Jabalpur', 'Gwalior', 'Ujjain', 'Ratlam', 'Sagar', 'Dewas'];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Wrench className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Home<span className="text-blue-400">Fix</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Reliable home services at transparent pricing. Serving tier-2 and tier-3 cities with verified, professional technicians.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map(s => (
                <li key={s.href}>
                  <Link to={s.href} className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h3 className="text-white font-semibold mb-4">We Serve</h3>
            <div className="flex flex-wrap gap-2">
              {cities.map(city => (
                <span key={city} className="text-xs bg-gray-800 text-gray-300 px-2.5 py-1 rounded-full">
                  {city}
                </span>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-3">And expanding to more cities every month!</p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-gray-300">+91 88888 88888</p>
                  <p className="text-xs text-gray-500">Mon–Sun, 8 AM – 9 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <p className="text-sm text-gray-300">support@homefix.in</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <p className="text-sm text-gray-300">Indore, Madhya Pradesh</p>
              </li>
            </ul>
            <Link
              to="/book"
              className="mt-5 inline-block bg-blue-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Book a Service
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">© 2025 HomeFix. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Terms of Service</a>
            <Link to="/admin" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
