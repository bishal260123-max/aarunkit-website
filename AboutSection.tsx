import { motion } from 'motion/react';
import { Target, Award, Users } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white md:py-32 relative overflow-hidden">
      {/* Decorative text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -rotate-90 select-none pointer-events-none opacity-[0.02] text-[150px] font-black uppercase whitespace-nowrap">
        Precision Engineering for 5+ Years
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1200" 
                alt="Construction Engineering" 
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-primary/10 mix-blend-overlay"></div>
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-10 -right-10 bg-brand-accent p-12 shadow-2xl z-20">
              <p className="text-6xl font-bold font-serif italic text-brand-primary leading-none">5+</p>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary mt-2">Years active Excellence</p>
            </div>
          </motion.div>
          
          <div className="relative z-10">
            <span className="text-brand-accent font-bold text-[10px] uppercase tracking-[0.4em] block mb-6">Who We Are</span>
            <h2 className="text-5xl lg:text-7xl font-bold text-brand-primary mb-10 tracking-tighter leading-[0.9]">
              The Hub for <br />
              <span className="text-brand-accent italic font-serif font-normal text-brand-muted">Structural Preservation.</span>
            </h2>
            
            <p className="text-lg text-brand-muted leading-relaxed mb-12 font-medium">
              Founded by Ankit Sha, Aarunkit Enterprise has evolved from a local consultancy into a regional leader in specialty construction chemicals and industrial water systems. We serve as an authorized applicator and technical hub for India's most challenging structural projects.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-brand-bg border border-brand-border flex items-center justify-center rounded-sm group-hover:border-brand-accent transition-all">
                  <Target size={20} className="text-brand-accent" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-primary uppercase tracking-widest mb-2">Our Mission</h4>
                  <p className="text-xs text-brand-muted leading-relaxed max-w-sm">To eliminate structural decay through scientific application of high-performance polymer systems.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-brand-bg border border-brand-border flex items-center justify-center rounded-sm group-hover:border-brand-accent transition-all">
                  <Award size={20} className="text-brand-accent" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-primary uppercase tracking-widest mb-2">ISO Certification</h4>
                  <p className="text-xs text-brand-muted leading-relaxed max-w-sm">Rigorous compliance with ISO 9001:2015 standards for quality management and site safety.</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-brand-bg border border-brand-border flex items-center justify-center rounded-sm group-hover:border-brand-accent transition-all">
                  <Users size={20} className="text-brand-accent" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-primary uppercase tracking-widest mb-2">Technical Force</h4>
                  <p className="text-xs text-brand-muted leading-relaxed max-w-sm">A dedicated team of 50+ certified applicators and structural consultants trained by global partners.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
