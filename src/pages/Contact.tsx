import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook } from 'lucide-react';
import { SEO } from '../components/SEO';
import { businessInfo } from '../data/businessInfo';

export function Contact() {
  return (
    <div className="bg-white">
      <SEO title="Contact Us" description="Get in touch with HOME DEEP CLEANERS for a free quote or specialized cleaning consultation." />
      
      {/* Hero Section with BG */}
      <section className="relative h-[50vh] min-h-100 flex items-center mb-24 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=1920" 
            alt="Contact background" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/80 via-transparent to-slate-950/80" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full pt-20">
          <div>
            <h1 className="text-xs font-bold uppercase tracking-[0.3em] text-teal-400 mb-6 font-display">Get In Touch</h1>
            <div className="font-display font-bold text-6xl md:text-8xl text-white tracking-tighter leading-[0.9] uppercase">
              START THE <br />
              <span className="text-white/60">DIALOGUE</span>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div>
            <p className="text-xl text-slate-600 leading-relaxed mb-16">
              Whether you need a one-time intensive deep clean or a complex maintenance schedule for a corporate estate, our consultants are ready to assist.
            </p>

            <div className="space-y-10">
              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 rounded-3xl bg-slate-50 flex items-center justify-center border border-slate-100 text-teal-600 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mb-2">Direct Line</div>
                  <a href={`tel:${businessInfo.phone}`} className="text-2xl font-display font-bold text-slate-900 hover:text-teal-600 transition-colors">
                    {businessInfo.phone}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 rounded-3xl bg-slate-50 flex items-center justify-center border border-slate-100 text-teal-600 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mb-2">Email Inquiry</div>
                  <a href={`mailto:${businessInfo.email}`} className="text-2xl font-display font-bold text-slate-900 hover:text-teal-600 transition-colors">
                    {businessInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 rounded-3xl bg-slate-50 flex items-center justify-center border border-slate-100 text-teal-600 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mb-2">Headquarters</div>
                  <p className="text-xl font-bold text-slate-900 leading-tight">
                    {businessInfo.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-20 flex space-x-6">
              <a href="#" className="flex items-center space-x-3 text-slate-900 font-bold group">
                <Instagram className="w-5 h-5 group-hover:text-teal-600 transition-colors" />
                <span className="border-b-2 border-slate-200 group-hover:border-teal-600 transition-all">Instagram</span>
              </a>
              <a href="#" className="flex items-center space-x-3 text-slate-900 font-bold group">
                <Facebook className="w-5 h-5 group-hover:text-teal-600 transition-colors" />
                <span className="border-b-2 border-slate-200 group-hover:border-teal-600 transition-all">Facebook</span>
              </a>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-12 rounded-[50px] shadow-2xl shadow-slate-200 border border-slate-100"
          >
            <h3 className="text-3xl font-display font-bold text-slate-900 mb-8 tracking-tight">Request a Quote</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                  <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all" placeholder="Arslan Ahmed" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Phone Number</label>
                  <input type="tel" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all" placeholder="+92 XXX XXXXXXX" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Service Required</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all appearance-none cursor-pointer">
                  <option>Select a service</option>
                  <option>Full House Deep Cleaning</option>
                  <option>Sofa & Upholstery Spa</option>
                  <option>Corporate Sanitization</option>
                  <option>Kitchen Degreasing</option>
                  <option>Other / Custom</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Your Message</label>
                <textarea rows={4} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all" placeholder="Tell us about the property size and specific requirements..."></textarea>
              </div>
              <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-teal-600 transition-all">
                <span>Send Request</span>
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-150 w-full relative transition-all duration-700 overflow-hidden">
        <iframe
          src="https://www.google.com/maps?q=House+number+51+Street+No+14,+Cavalry+Ground,+Lahore&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="HOME DEEP CLEANERS Location"
          className="w-full h-full"
        ></iframe>
      </section>
    </div>
  );
}
