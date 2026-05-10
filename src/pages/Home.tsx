import { motion } from 'motion/react';
import { ArrowRight, Star, CheckCircle2, ShieldCheck, Clock, Users, ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { businessInfo, services, testimonials } from '../data/businessInfo';

export function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div>
      <SEO />
      
      {/* Hero Section - Split Layout */}
      <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0 opacity-40">
           <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1920" 
            alt="Background texture" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-950/80 to-transparent z-1" />
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full py-12 lg:py-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              <span>Professional Hygiene Specialists</span>
            </div>
            
            <h1 className="font-display font-bold text-6xl md:text-7xl lg:text-8xl text-white leading-[0.9] tracking-tighter mb-8">
              PRISTINE <br />
              <span className="text-teal-400">SPACES,</span> <br />
              REDEFINED.
            </h1>
            
            <p className="text-xl text-slate-300 mb-10 max-w-lg leading-relaxed">
              We bring clinical-grade sanitization and meticulous detailing to Lahore's finest properties. Experience the power of professional deep cleaning.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link 
                to="/services" 
                className="w-full sm:w-auto bg-teal-500 text-slate-950 px-8 py-4 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-white transition-all shadow-xl shadow-teal-500/20"
              >
                <span>View Our Services</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a 
                href="/contact"
                className="w-full sm:w-auto text-white font-bold flex items-center justify-center space-x-2 hover:text-teal-400 transition-colors"
              >
                <span>Book a Cleaning</span>
                <span className="text-slate-400 font-normal">| {businessInfo.phone}</span>
              </a>
            </div>

            <div className="mt-16 flex items-center space-x-8">
              <div>
                <div className="text-3xl font-display font-bold text-white">1,200+</div>
                <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">Residences Cleaned</div>
              </div>
              <div className="w-px h-10 bg-slate-800" />
              <div>
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                  <span className="text-3xl font-display font-bold text-white">4.9</span>
                </div>
                <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">Google Reviews</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-[40px] overflow-hidden shadow-2xl relative z-10 h-full min-h-75 lg:min-h-100">
              {/* <img 
                src="https://images.unsplash.com/photo-1550963295-019d8a8a61c5?auto=format&fit=crop&q=80&w=1200" 
                alt="Professional deep cleaning equipment" 
                className="w-50% h-40%"
                referrerPolicy="no-referrer"
              /> */}
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl text-white">
                  <div className="text-sm font-bold uppercase tracking-widest text-teal-300 mb-2">Next Availability</div>
                  <div className="text-2xl font-display font-bold">Available Now (24/7)</div>
                  <p className="text-sm text-white/70 mt-2">Serving Cavalry Ground, Cantonment, and DHA Lahore.</p>
                </div>
              </div>
            </div>
            
            {/* Floating Bento Element */}
            {/* <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -right-6 lg:-right-12 z-20 bg-teal-600 text-white p-8 rounded-4xl shadow-2xl max-w-50"
            >
              <ShieldCheck className="w-10 h-10 mb-4" />
              <div className="text-lg font-bold leading-tight">ISO-Certified Solutions</div>
            </motion.div> */}
          </motion.div>
        </div>
      </section>

      {/* Services Section - Bento Grid */}
      <section className="py-32 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-teal-600 mb-6 font-display">Specialized Solutions</h2>
              <div className="font-display font-bold text-5xl md:text-6xl text-slate-900 tracking-tighter leading-[1.1]">
                THE ART OF <br />
                <span className="text-slate-400">CLEANLINESS</span>
              </div>
            </div>
            <Link to="/services" className="group flex items-center space-x-3 text-slate-900 font-bold border-b-2 border-slate-900 pb-2 hover:text-teal-600 hover:border-teal-600 transition-all">
              <span>View All Services</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Large Bento Item */}
            <motion.div 
              variants={itemVariants}
              className="md:col-span-2 relative group overflow-hidden rounded-[40px] bg-slate-900 h-112.5"
            >
              <img 
                src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=1200" 
                alt="House cleaning" 
                className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-10 left-10 right-10">
                <div className="text-white text-3xl font-display font-bold mb-4">{services[0].name}</div>
                <p className="text-slate-300 text-lg mb-6 max-w-md">{services[0].description}</p>
                <Link to={`/services/${services[0].id}`} className="inline-flex h-12 w-12 rounded-full bg-white text-slate-950 items-center justify-center hover:bg-teal-400 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>

            {/* Middle Vertical */}
            <motion.div 
              variants={itemVariants}
              className="relative group overflow-hidden rounded-[40px] bg-teal-500 h-112.5"
            >
              <div className="p-10 flex flex-col h-full justify-between relative z-10">
                <Sparkles className="w-12 h-12 text-white" />
                <div>
                  <div className="text-white text-2xl font-display font-bold mb-2">Our Promise</div>
                  <p className="text-teal-50 text-sm leading-relaxed">We use proprietary hospital-grade sanitization protocols tailored for high-end Lahori properties.</p>
                </div>
              </div>
              <div className="absolute -bottom-12.5 -right-12.5 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            </motion.div>

            {/* Bottom Row */}
            {services.slice(1, 4).map((service, index) => (
              <motion.div 
                key={service.id}
                variants={itemVariants}
                className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 flex flex-col justify-between h-100 hover:shadow-xl transition-shadow duration-500"
              >
                <div className="flex justify-between items-start">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-teal-600">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <ArrowUpRight className="w-6 h-6 text-slate-300" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">{service.name}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{service.description}</p>
                  <Link 
                    to={`/services/${service.id}`}
                    className="text-sm font-bold text-teal-600 hover:text-teal-700 underline underline-offset-8"
                  >
                    Learn More
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Dynamic Offer Section */}
      <section className="py-32 relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-slate-950 rounded-[60px] p-12 md:p-24 relative overflow-hidden flex flex-col items-center text-center">
            <div className="absolute top-0 right-0 p-12 opacity-10 hidden lg:block">
              <Sparkles className="w-64 h-64 text-white" />
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative z-10 max-w-3xl"
            >
              <h2 className="text-teal-400 font-bold uppercase tracking-widest text-sm mb-6">Exclusive Privileges</h2>
              <h3 className="text-4xl md:text-6xl text-white font-display font-bold tracking-tight mb-12">
                JOIN OUR PREMIER <br />
                <span className="text-teal-400">CIRCLE</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-16">
                <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
                  <div className="text-white font-bold text-xl mb-4">Referral Reward</div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{businessInfo.offers.referral}</p>
                  <div className="h-1 w-20 bg-teal-500 rounded-full" />
                </div>
                <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
                  <div className="text-white font-bold text-xl mb-4">Client Loyalty</div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{businessInfo.offers.returning}</p>
                  <div className="h-1 w-20 bg-teal-500 rounded-full" />
                </div>
              </div>
              
              <Link 
                to="/contact"
                className="inline-flex items-center space-x-3 px-10 py-5 bg-teal-500 text-slate-950 rounded-full font-bold hover:bg-white hover:scale-105 transition-all duration-300"
              >
                <span>Inquire About Rewards</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-24 bg-linear-to-b from-white to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-teal-600 mb-6 font-display">Client Satisfaction</h2>
            <div className="font-display font-bold text-5xl md:text-6xl text-slate-900 tracking-tighter leading-tight mb-6 uppercase">
              TRUSTED BY LAHORE'S <br />
              <span className="text-slate-400">ELITE ESTATES</span>
            </div>
            
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-xl transition-all duration-500 group"
              >
                <div>
                  <div className="flex space-x-1 mb-8">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-lg text-slate-700 leading-relaxed italic mb-8 group-hover:text-slate-900 transition-colors">
                    "{testimonial.feedback}"
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-teal-600 font-display font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-display font-bold text-slate-900">{testimonial.name}</div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features List */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-4xl bg-slate-50 flex items-center justify-center text-teal-600 mb-8 border border-slate-100">
                <Clock className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-display font-bold text-slate-900 mb-4">24/7 Emergency Response</h4>
              <p className="text-slate-500 leading-relaxed">Spills, events, or unexpected visits? Our crew is ready to deploy at any hour across Lahore.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-4xl bg-slate-50 flex items-center justify-center text-teal-600 mb-8 border border-slate-100">
                <Users className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-display font-bold text-slate-900 mb-4">Vetted & Trained Staff</h4>
              <p className="text-slate-500 leading-relaxed">Every professional undergo rigorous background checks and intensive clinical-grade cleaning training.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-4xl bg-slate-50 flex items-center justify-center text-teal-600 mb-8 border border-slate-100">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-display font-bold text-slate-900 mb-4">Premium Equipment</h4>
              <p className="text-slate-500 leading-relaxed">We use Karcher steam cleaners and high-HEPA vacuums to ensure the highest standards of hygiene.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:row items-center justify-between gap-12 bg-white p-12 rounded-[50px] border border-slate-100">
            <div className="text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Ready for a Transformative Clean?</h3>
              <p className="text-slate-500">Contact us today for a free on-site assessment and quote.</p>
            </div>
            <div className="flex flex-col sm:row gap-4 w-full md:w-auto">
              <a 
                href={`tel:${businessInfo.phone}`}
                className="bg-slate-950 text-white px-10 py-5 rounded-2xl font-bold text-center hover:bg-teal-600 transition-colors"
              >
                Call {businessInfo.phone}
              </a>
              <Link 
                to="/contact"
                className="bg-white border-2 border-slate-950 text-slate-950 px-10 py-5 rounded-2xl font-bold text-center hover:bg-slate-50 transition-colors"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
