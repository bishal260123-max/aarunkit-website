import { Link } from 'react-router-dom';
import { Facebook, Instagram } from 'lucide-react';
import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import Logo from './Logo';

export default function Footer() {
  const [settings, setSettings] = useState({
    address: 'SILIGURI, WB 734001',
    facebookUrl: '#',
    instagramUrl: '#',
    googleUrl: '#',
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'settings', 'global'));
        if (docSnap.exists()) {
          const data = docSnap.data();
          setSettings({
            address: data.address || 'SILIGURI, WB 734001',
            facebookUrl: data.facebookUrl || '#',
            instagramUrl: data.instagramUrl || '#',
            googleUrl: data.googleUrl || '#',
          });
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchSettings();
  }, []);

  return (
    <footer className="py-16 bg-white border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 pb-16 border-b border-brand-border">
          <Link to="/" className="flex items-center space-x-4 group">
            <Logo className="w-16 h-16" />
            <div className="flex flex-col">
              <span className="text-brand-primary font-bold text-xl tracking-tighter leading-none uppercase">AARUNKIT</span>
              <span className="text-brand-accent font-bold text-[10px] tracking-[0.3em] leading-none uppercase">Enterprise</span>
            </div>
          </Link>
          
          <div className="flex flex-col gap-6">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted">Navigation</span>
            <div className="flex flex-wrap items-center gap-x-12 gap-y-4 text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary/60">
              <Link to="/products" className="hover:text-brand-accent transition-colors">Products</Link>
              <Link to="/services" className="hover:text-brand-accent transition-colors">Services</Link>
              <Link to="/gallery" className="hover:text-brand-accent transition-colors">Gallery</Link>
              <Link to="/brochures" className="hover:text-brand-accent transition-colors">Brochures</Link>
              <Link to="/about" className="hover:text-brand-accent transition-colors">Expertise</Link>
              <Link to="/contact" className="hover:text-brand-accent transition-colors">Connect</Link>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted">Social Pulse</span>
            <div className="flex items-center gap-6">
              <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-bg hover:bg-brand-accent hover:text-white transition-all border border-brand-border group">
                <Facebook size={16} />
              </a>
              <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-bg hover:bg-brand-accent hover:text-white transition-all border border-brand-border group">
                <Instagram size={16} />
              </a>
              <a href={settings.googleUrl} target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-bg hover:bg-brand-accent hover:text-white transition-all border border-brand-border group">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-10 flex flex-col md:flex-row justify-between items-center text-[9px] font-bold tracking-[0.3em] uppercase text-brand-muted opacity-60">
          <div>© {new Date().getFullYear()} Aarunkit Enterprise. {settings.address.toUpperCase()}. All rights reserved.</div>
          <div className="flex gap-10 mt-6 md:mt-0">
            <span>Security Statement</span>
            <span>Compliance v1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
