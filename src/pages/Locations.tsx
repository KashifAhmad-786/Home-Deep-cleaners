import { motion } from 'motion/react';
import { MapPin, ArrowRight, Navigation } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { locations } from '../data/businessInfo';

export function Locations() {
  return (
    <div className="bg-white">
      <SEO title="Service Areas" description="Explore the areas we serve in Lahore, including Cavalry Ground, DHA, and Gulberg." />
      
      {/* Hero Section with BG */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center mb-24 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=1920" 
            alt="Locations background" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950/80" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full pt-20">
          <div className="max-w-4xl">
            <h1 className="text-xs font-bold uppercase tracking-[0.3em] text-teal-400 mb-6 font-display">Service Areas</h1>
            <div className="font-display font-bold text-6xl md:text-8xl text-white tracking-tighter leading-[0.9] mb-12 uppercase">
              CRAFTING PRISTINE <br />
              <span className="text-white/60">NEIGHBORHOODS</span>
            </div>
            <p className="text-xl text-white/90 leading-relaxed max-w-2xl">
              We provide rapid-response deep cleaning across Lahore's most prestigious residential and commercial zones. Discover our regional expertise.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-32 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {locations.map((location, index) => (
              <motion.div 
                key={location.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white p-12 rounded-[50px] border border-slate-100 hover:border-teal-500 hover:shadow-2xl hover:shadow-teal-100/50 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-10">
                    <div className="w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center text-teal-600 group-hover:bg-teal-500 group-hover:text-white transition-colors duration-500">
                      <MapPin className="w-8 h-8" />
                    </div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{location.region}</span>
                  </div>
                  <h3 className="text-4xl font-display font-bold text-slate-900 mb-6 tracking-tight">{location.name}</h3>
                  <p className="text-slate-500 leading-relaxed mb-10 text-lg">{location.description}</p>
                </div>
                
                <Link 
                  to={`/locations/${location.id}`}
                  className="flex items-center space-x-3 text-slate-900 font-bold group-hover:text-teal-600 transition-colors"
                >
                  <span>Explore Regional Reach</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="p-16 rounded-[60px] border-4 border-slate-950 bg-slate-50">
            <Navigation className="w-12 h-12 text-teal-600 mx-auto mb-8" />
            <h2 className="text-4xl font-display font-bold text-slate-900 mb-6 tracking-tighter">Don't See Your Area?</h2>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              While we primarily focus on South and Central Lahore, we often cater to large-scale projects in Bahria Town, Lake City, and Johar Town.
            </p>
            <Link 
              to="/contact"
              className="inline-flex items-center space-x-3 px-10 py-5 bg-slate-950 text-white rounded-2xl font-bold hover:bg-teal-600 transition-colors"
            >
              <span>Request Custom Zone Quote</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
