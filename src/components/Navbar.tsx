import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles, Phone } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Locations', path: '/locations' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHome = location.pathname === '/';
  const shouldShowBg = scrolled || !isHome;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${shouldShowBg ? 'bg-slate-50/95 backdrop-blur-lg py-4 shadow-md' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 group">
          <Sparkles className={`w-8 h-8 transition-colors duration-500 ${shouldShowBg ? 'text-teal-600' : 'text-teal-400'}`} />
          <span className={`font-display font-bold text-xl tracking-tight uppercase transition-colors duration-500 ${shouldShowBg ? 'text-slate-900' : 'text-white'}`}>
            {businessInfo.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium tracking-wide transition-colors ${
                shouldShowBg 
                  ? (location.pathname === link.path ? 'text-teal-600' : 'text-slate-600 hover:text-teal-600') 
                  : (location.pathname === link.path ? 'text-teal-400' : 'text-white/80 hover:text-white')
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`tel:${businessInfo.phone}`}
            className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              shouldShowBg ? 'bg-slate-900 text-white hover:bg-teal-700' : 'bg-white text-slate-900 hover:bg-teal-400'
            }`}
          >
            <Phone className="w-4 h-4" />
            <span>Call Now</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className={`md:hidden ${shouldShowBg ? 'text-slate-900' : 'text-white'}`} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-lg font-semibold text-slate-900"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={`tel:${businessInfo.phone}`}
                className="flex items-center justify-center space-x-2 bg-teal-600 text-white py-4 rounded-xl font-bold"
              >
                <Phone className="w-5 h-5" />
                <span>Call Us</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
