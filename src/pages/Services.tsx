import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { services } from '../data/businessInfo';

export function Services() {
  return (
    <div className="bg-white">
      <SEO title="Our Services" description="Explore our range of professional deep cleaning services in Lahore." />
      
      {/* Hero Section with BG */}
      <section className="relative min-h-125 h-[60vh] flex items-center mb-24 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://plus.unsplash.com/premium_photo-1663011218145-c1d0c3ba3542?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Services background" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/80 via-transparent to-slate-950/80" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full pt-20">
          <div className="max-w-3xl">
            <h1 className="text-xs font-bold uppercase tracking-[0.3em] text-teal-400 mb-6 font-display">Specialized Expertise</h1>
            <div className="font-display font-bold text-6xl md:text-8xl text-white tracking-tighter leading-[0.9] mb-12">
              PRECISION <br />
              <span className="text-white/60">SERVICES</span>
            </div>
            <p className="text-xl text-white/90 leading-relaxed max-w-xl">
              We don't offer generic cleaning. Each of our services is a specialized operation designed for deep sanitization and aesthetic restoration.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-32">
        <div className="max-w-7xl mx-auto px-6 space-y-32">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
            >
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-[40px] overflow-hidden shadow-2xl group">
                  <img 
                    src={service.imageUrl} 
                    alt={service.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
              </div>
              
              <div className="w-full lg:w-1/2">
                <div className="inline-flex h-12 w-12 rounded-2xl bg-teal-500 text-white items-center justify-center mb-10 shadow-lg shadow-teal-200">
                  <span className="font-display font-bold text-xl">{index + 1}</span>
                </div>
                <h2 className="text-4xl font-display font-bold text-slate-900 mb-6 tracking-tight">{service.name}</h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">{service.longDescription}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center space-x-3 text-slate-700 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex items-center space-x-6">
                  <Link 
                    to={`/services/${service.id}`}
                    className="bg-slate-950 text-white px-8 py-4 rounded-2xl font-bold flex items-center space-x-3 hover:bg-teal-600 transition-all shadow-xl shadow-slate-200"
                  >
                    <span>View Service Details</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                    Starts from <br />
                    <span className="text-slate-900 font-display text-lg tracking-normal lowercase">{service.priceRange}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-8 tracking-tighter">Need a Custom Maintenance Plan?</h2>
            <p className="text-lg text-slate-500 mb-12">For corporate retreats, construction sites, or large estates, we provide tailor-made hygiene strategies.</p>
            <Link 
              to="/contact"
              className="inline-flex items-center space-x-3 px-12 py-5 bg-teal-500 text-slate-950 rounded-full font-bold hover:bg-white border-2 border-transparent hover:border-slate-950 transition-all duration-300"
            >
              <span>Speak with an Expert</span>
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
