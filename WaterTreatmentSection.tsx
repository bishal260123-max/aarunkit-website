import { motion } from 'motion/react';

const solutions = [
  "Packaged Drinking Water Plants",
  "Package Sewage Treatment Plants (PWTS/PSTP)",
  "Effluent Treatment Plants (ETP)",
  "DM Plants Two Bed & Mix Bed",
  "Commercial RO Plants",
  "Iron Remover Plants & Water Softner",
  "Swimming Pool Treatment",
];

export default function WaterTreatmentSection() {
  return (
    <section id="water" className="py-24 bg-brand-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-accent/5 skew-x-12 translate-x-1/2 hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-brand-accent font-bold text-[10px] uppercase tracking-[0.3em] block mb-6">Industrial Division</span>
            <h2 className="text-4xl lg:text-6xl font-bold mb-8 tracking-tighter leading-tight">
              Advanced Water <br />
              <span className="italic font-serif font-normal text-white/40">Treatment Systems</span>
            </h2>
            <p className="text-lg text-white/50 mb-12 font-light leading-relaxed max-w-lg">
              We design, fabricate, and commission high-capacity purification systems for industrial complexes, hospitals, and residential sectors.
            </p>
            
            <div className="grid md:grid-cols-2 gap-y-6 gap-x-12">
              {solutions.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 group">
                  <div className="w-1 h-1 bg-brand-accent group-hover:w-4 transition-all duration-300"></div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/60 group-hover:text-white transition-colors leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
            
            <a 
              href="#contact" 
              className="inline-block mt-16 text-xs font-bold uppercase tracking-[0.2em] border-b border-brand-accent py-2 hover:text-brand-accent transition-colors"
            >
              Request Plant Design
            </a>
          </div>
          
          <div className="relative">
            <div className="aspect-square border border-white/10 p-4 relative group">
              <div className="absolute inset-0 bg-brand-accent/5 animate-pulse"></div>
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000" 
                alt="Industrial Water Treatment"
                className="w-full h-full object-cover transition-all duration-700 opacity-80 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-brand-accent p-10 hidden md:block">
                <p className="text-[10px] font-bold uppercase tracking-widest mb-2 text-white/80">Project Scope</p>
                <p className="text-3xl font-bold font-serif italic">Turnkey Solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
