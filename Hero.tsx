import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-brand-primary text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover"
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-primary/80 to-transparent" />
      </div>
      
      {/* Accent Glow */}
      <div className="absolute top-1/4 -right-1/4 w-96 h-96 bg-brand-accent/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-accent/10 border border-brand-accent/20 rounded-sm mb-8">
              <ShieldCheck size={14} className="text-brand-accent" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-accent">Quality • Strength • Reliability</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold mb-10 tracking-tighter leading-tight">
              Professional Water Treatment Plant, <br />
              <span className="text-brand-accent italic font-serif font-normal">Swimming Pool Work</span> <br />
              and Waterproofing Solutions.
            </h1>
            
            <p className="text-lg lg:text-xl text-white/60 mb-12 leading-relaxed max-w-2xl font-light">
              A newly launched enterprise delivering premium structural waterproofing and advanced water treatment. Built on 5 years of unwavering industry expertise.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-10">
              <Link 
                to="/gallery"
                className="group w-full sm:w-auto bg-brand-accent text-brand-primary px-12 py-5 font-black text-xs uppercase tracking-[0.3em] hover:bg-white transition-all flex items-center justify-center gap-3"
              >
                The Hub Portfolio
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="flex items-center gap-8 border-l border-white/10 pl-8">
                <div>
                  <p className="text-white font-bold text-2xl leading-none font-serif italic">100+</p>
                  <p className="text-[8px] font-bold uppercase tracking-widest text-brand-accent mt-1">Projects</p>
                </div>
                <div>
                  <p className="text-white font-bold text-2xl leading-none font-serif italic">5+</p>
                  <p className="text-[8px] font-bold uppercase tracking-widest text-brand-accent mt-1">Years Experience</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-20">
        <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-white">Scroll to Discover</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-accent to-transparent"></div>
      </div>
    </section>
  );
}
