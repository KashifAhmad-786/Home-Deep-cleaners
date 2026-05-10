import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, CheckCircle2, Navigation, MessageSquare, Phone } from 'lucide-react';
import { SEO } from '../components/SEO';
import { locations, businessInfo } from '../data/businessInfo';

export function LocationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = locations.find(l => l.id === id);

  if (!location) {
    return (
      <div className="pt-40 flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
        <h1 className="text-4xl font-display font-bold text-slate-900 mb-6 uppercase">ZONE NOT IDENTIFIED</h1>
        <p className="text-slate-500 mb-10 font-bold uppercase tracking-widest text-sm">THE REQUESTED SERVICE ZONE IS BEYOND OUR CURRENT PERIMETER.</p>
        <Link to="/locations" className="bg-slate-950 text-white px-8 py-4 rounded-2xl font-bold">RETURN TO BASE</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 min-h-screen bg-white">
      <SEO title={`Deep Cleaning in ${location.name}`} description={`Specialized sanitization and cleaning services tailored for the residents of ${location.name}, Lahore.`} />
      
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-slate-400 hover:text-slate-900 font-bold mb-20 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Areas</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-3 text-teal-600 font-bold uppercase tracking-[0.2em] text-sm mb-10">
              <Navigation className="w-5 h-5" />
              <span>ACTIVE SERVICE ZONE</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-display font-bold text-slate-900 mb-12 tracking-tighter leading-[0.9] uppercase">
              {location.name} <br />
              <span className="text-slate-300">PRECISION.</span>
            </h1>

            <p className="text-2xl font-display font-medium text-slate-600 leading-relaxed mb-16 max-w-xl">
              {location.description}
            </p>

            <div className="space-y-12 mb-20">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mb-8">Piped Coverage Areas</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {location.keyAreas.map((area, index) => (
                    <div key={index} className="flex items-center space-x-4 p-6 rounded-3xl bg-slate-50 border border-slate-100">
                      <CheckCircle2 className="w-5 h-5 text-teal-500" />
                      <span className="font-bold text-slate-800">{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="space-y-12">
            <div className="p-12 md:p-16 rounded-[60px] bg-slate-950 text-white relative overflow-hidden">
              <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-teal-500/20 rounded-full blur-[80px]" />
              
              <div className="relative z-10">
                <h3 className="text-3xl font-display font-bold mb-10 tracking-tight">Deploy a Specialist in {location.name}</h3>
                <p className="text-slate-400 text-lg leading-relaxed mb-12">
                  Our dispatch center is located in Cavalry Ground, ensuring a 30-minute response time for most areas within {location.name}.
                </p>
                
                <div className="space-y-6 mb-12">
                  <div className="flex items-center space-x-6 pb-6 border-b border-white/10">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-teal-400" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Call Dispatch</div>
                      <div className="text-xl font-bold">{businessInfo.phone}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6 pb-6 border-b border-white/10">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-teal-400" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">WhatsApp Query</div>
                      <div className="text-xl font-bold">Rapid Response Active</div>
                    </div>
                  </div>
                </div>

                <Link 
                  to="/contact"
                  className="w-full py-5 bg-teal-500 text-slate-950 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-white transition-colors"
                >
                  <span>Book This Zone</span>
                  <Navigation className="w-5 h-5" />
                </Link>
              </div>
            </div>

            <div className="p-12 rounded-[50px] border border-slate-200">
              <h4 className="text-xl font-display font-bold text-slate-900 mb-6">Zone Logistics</h4>
              <p className="text-slate-500 mb-8 leading-relaxed">
                For commercial properties in {location.name}, we offer midnight and early morning deployment to minimize operational friction. Residential deep cleans are typically scheduled between 8:00 AM and 6:00 PM.
              </p>
              <div className="flex items-center space-x-3 text-slate-900 font-bold">
                <div className="w-2 h-2 rounded-full bg-teal-500" />
                <span>24/7 Operations Perimeter</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-6 tracking-tight">PREMIUM GUARANTEE</h2>
          <p className="text-slate-500 leading-relaxed">
            All services rendered in {location.name} are backed by our 24-hour Reclean Policy. If you identify a missed detail within 24 hours, we redeploy our crew immediately at no additional cost.
          </p>
        </div>
      </section>
    </div>
  );
}
