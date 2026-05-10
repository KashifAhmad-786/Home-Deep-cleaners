import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, ShieldCheck, Clock, Award, Phone, Users } from 'lucide-react';
import { SEO } from '../components/SEO';
import { services, businessInfo } from '../data/businessInfo';

export function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = services.find(s => s.id === id);

  if (!service) {
    return (
      <div className="pt-40 flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
        <h1 className="text-4xl font-display font-bold text-slate-900 mb-6">Service Not Found</h1>
        <p className="text-slate-500 mb-10">The specialized cleaning service you are looking for does not exist or has been moved.</p>
        <Link to="/services" className="bg-slate-950 text-white px-8 py-4 rounded-2xl font-bold">Return to Services</Link>
      </div>
    );
  }

  return (
    <div className="pt-32">
      <SEO title={service.name} description={service.description} />
      
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-slate-500 hover:text-teal-600 font-bold mb-12 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 mb-10 tracking-tighter leading-[0.9]">
              {service.name.split(' ').map((word, i) => (
                <span key={i} className={i === 0 ? '' : 'text-teal-600 block'}>
                  {word}{' '}
                </span>
              ))}
            </h1>
            
            <p className="text-xl text-slate-600 mb-12 leading-relaxed">
              {service.longDescription}
            </p>

            <div className="space-y-6 mb-16">
              {service.benefits.map((benefit, i) => (
                <div key={i} className="flex items-start space-x-4 p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl transition-all">
                  <CheckCircle2 className="w-6 h-6 text-teal-600 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-bold text-slate-900">{benefit}</div>
                    <div className="text-sm text-slate-500">Meticulously maintained standard for every session.</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-950 rounded-[40px] p-10 text-white flex flex-col md:row items-center justify-between gap-10">
              <div>
                <div className="text-teal-400 font-bold text-xs uppercase tracking-widest mb-2">Pricing Inquiry</div>
                <div className="text-3xl font-display font-bold mb-4">{service.priceRange}</div>
                <p className="text-slate-400 text-sm">Pricing depends on area size and complexity. Contact us for a precise quote.</p>
              </div>
              <a 
                href={`tel:${businessInfo.phone}`}
                className="bg-teal-500 text-slate-950 px-8 py-4 rounded-2xl font-bold flex items-center space-x-3 shrink-0 hover:bg-white transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>Call for Quote</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="rounded-[50px] overflow-hidden shadow-2xl relative aspect-[4/5]">
              <img 
                src={service.imageUrl} 
                alt={service.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-slate-900/10" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-8 rounded-3xl bg-teal-50 flex flex-col items-center text-center">
                <ShieldCheck className="w-8 h-8 text-teal-600 mb-4" />
                <div className="font-bold text-slate-900">Certified Saftey</div>
              </div>
              <div className="p-8 rounded-3xl bg-teal-50 flex flex-col items-center text-center">
                <Clock className="w-8 h-8 text-teal-600 mb-4" />
                <div className="font-bold text-slate-900">Rapid Result</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Why Choose Us Minimal Section */}
      <section className="bg-slate-50 py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:row items-center justify-between gap-16">
            <div className="max-w-xl">
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-8 tracking-tighter">Setting the Gold Standard in Punjab</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-slate-200">
                    <Award className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">Hospital Grade Hygiene</h4>
                    <p className="text-slate-500 text-sm">We use medical-level disinfectants and proprietary protocols normally reserved for healthcare facilities.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-slate-200">
                    <Users className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">Elite Crew Training</h4>
                    <p className="text-slate-500 text-sm">Our specialists undergo 120 hours of hands-on training before attending their first premium client residence.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2">
               <img 
                src="https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=800" 
                alt="Equipment detail" 
                className="rounded-[40px] shadow-lg grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
