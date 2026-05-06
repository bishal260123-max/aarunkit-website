import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Brochures', path: '/brochures' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-lg border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-3 group">
            <Logo className="w-12 h-12" />
            <div className="flex flex-col">
              <span className="text-brand-primary font-bold text-lg tracking-tight leading-none uppercase">AARUNKIT</span>
              <span className="text-brand-accent font-bold text-[10px] tracking-[0.2em] leading-none uppercase">Enterprise</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-10 text-[11px] font-bold text-brand-primary/80 uppercase tracking-[0.15em]">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className={`transition-colors ${isActive(link.path) ? 'text-brand-accent' : 'hover:text-brand-accent'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/contact" 
              className="bg-brand-primary text-white px-6 py-2.5 rounded-sm hover:bg-brand-secondary transition-all flex items-center gap-2 border border-brand-accent/30"
            >
              Get In Touch
            </Link>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-brand-bg border-b border-brand-border p-8 space-y-6 text-[10px] font-bold tracking-[0.2em] uppercase"
        >
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`block ${isActive(link.path) ? 'text-brand-accent' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/contact" 
            className="block text-brand-accent"
            onClick={() => setIsOpen(false)}
          >
            Inquire
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
