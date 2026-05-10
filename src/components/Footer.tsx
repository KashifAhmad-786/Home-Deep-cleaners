import { Link } from 'react-router-dom';
import { Sparkles, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { businessInfo, services } from '../data/businessInfo';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center space-x-2 text-white mb-6">
            <Sparkles className="w-8 h-8 text-teal-400" />
            <span className="font-display font-bold text-xl tracking-tight uppercase">
              HOME DEEP CLEANERS
            </span>
          </Link>
          <p className="text-sm leading-relaxed mb-8">
            Setting the gold standard for deep cleaning in Punjab. We bring professional hygiene and sparkle to your living spaces with meticulous attention to detail.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-slate-900 rounded-lg hover:text-teal-400 transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="p-2 bg-slate-900 rounded-lg hover:text-teal-400 transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="p-2 bg-slate-900 rounded-lg hover:text-teal-400 transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Our Services</h4>
          <ul className="space-y-4 text-sm">
            {services.map(service => (
              <li key={service.id}>
                <Link to={`/services/${service.id}`} className="hover:text-teal-400 transition-colors">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Connect</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-teal-400 flex-shrink-0" />
              <span>{businessInfo.address}</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-teal-400 flex-shrink-0" />
              <a href={`tel:${businessInfo.phone}`} className="hover:text-teal-400">{businessInfo.phone}</a>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-teal-400 flex-shrink-0" />
              <a href={`mailto:${businessInfo.email}`} className="hover:text-teal-400">{businessInfo.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Our Promise</h4>
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <p className="text-xs italic leading-loose text-slate-300">
              "We don't just clean; we transform. Every corner, every fiber, every surface—meticulously sanitized for your peace of mind."
            </p>
            <div className="mt-4 flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-teal-500/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-teal-400" />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-tighter text-slate-400">Guaranteed Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-slate-900 flex flex-col md:row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-xs">© 2024 HOME DEEP CLEANERS. All rights reserved.</p>
        <div className="flex space-x-8 text-xs underline underline-offset-4 decoration-slate-800 hover:decoration-teal-400">
          <Link to="#">Privacy Policy</Link>
          <Link to="#">Terms of Service</Link>
          <Link to="#">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
}
