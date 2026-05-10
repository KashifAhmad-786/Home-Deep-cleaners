import { motion } from 'motion/react';
import { SEO } from '../components/SEO';
import { businessInfo } from '../data/businessInfo';

export function About() {
  return (
    <div className="bg-white">
      <SEO title="About Us" description="Learn about HOME DEEP CLEANERS and our commitment to professional hygiene and customer satisfaction." />
      
      {/* Hero Section with BG */}
      <section className="relative h-[70vh] min-h-125 flex items-center mb-24 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&q=80&w=1920" 
            alt="About hero background" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/80 via-transparent to-slate-950/80" />
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10 pt-20">
          <h1 className="text-xs font-bold uppercase tracking-[0.4em] text-teal-400 mb-8 font-display">Philosophy & Origin</h1>
          <div className="font-display font-bold text-6xl md:text-8xl text-white tracking-tighter leading-[0.9]">
            REDEFINING <br />
            <span className="text-white/60">HYGIENE</span>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            <div className="text-slate-600 text-lg leading-relaxed space-y-10">
              <p className="first-letter:text-7xl first-letter:font-display first-letter:font-bold first-letter:text-slate-900 first-letter:mr-4 first-letter:float-left">
                Founded with a vision to bring world-class deep cleaning standards to Pakistan, HOME DEEP CLEANERS has evolved into the city's most trusted partner for high-end residential and commercial sanitization.
              </p>
              <p>
                We recognized a gap in the market: the need for more than just a superficial wipe-down. Modern properties required sophisticated equipment, eco-friendly chemical profiles, and a crew that understands the value of premium finishes—from marble flooring to Italian velvet upholstery.
              </p>
              <div className="bg-slate-50 p-12 rounded-[50px] border border-slate-100">
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-6 tracking-tight">Our Mission</h3>
                <p className="italic text-slate-500">
                  "To elevate the standards of living in Lahore through scientific cleaning solutions, promoting health and aesthetic excellence in every space we touch."
                </p>
              </div>
            </div>
            
            <div className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-10 rounded-[40px] bg-slate-950 text-white flex flex-col justify-between h-75">
                  <div className="text-5xl font-display font-bold text-teal-400">12+</div>
                  <div className="text-lg font-bold">Years of Combined Expertise</div>
                </div>
                <div className="p-10 rounded-[40px] bg-teal-500 text-white flex flex-col justify-between h-75">
                  <div className="text-5xl font-display font-bold text-white">100%</div>
                  <div className="text-lg font-bold">Client Satisfaction Rate</div>
                </div>
              </div>
              <div className="p-12 rounded-[50px] bg-white border border-slate-100 shadow-xl shadow-slate-200">
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-6 tracking-tight">The 5-Step Deep Clean Protocol</h3>
                <ul className="space-y-6">
                  {[
                    'Substrate-Specific Assessment',
                    'Industrial Steam Pre-treatment',
                    'HEPA Multi-stage Extraction',
                    'Biocide Hospital-Grade Disinfection',
                    'Final Quality Audit & Preservation'
                  ].map((step, i) => (
                    <li key={i} className="flex items-center space-x-4">
                      <span className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">{i + 1}</span>
                      <span className="font-bold text-slate-700">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* No images in content rule applied here */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-8 tracking-tight">Meet the Specialists</h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Our team consists of more than just cleaners. They are trained technicians skilled in material science and hygiene management. Each crew leader at HOME DEEP CLEANERS brings a minimum of 5 years of hospitality experience.
          </p>
        </div>
      </section>
    </div>
  );
}
