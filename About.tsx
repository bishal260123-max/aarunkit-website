import { motion } from 'motion/react';
import { Target, Award, Users, ShieldCheck, Zap } from 'lucide-react';
import Stats from '../components/Stats';
import SEO from '../components/SEO';

export default function About() {
  return (
    <main className="pt-24 min-h-screen bg-white">
      <SEO 
        title="About Aarunkit Enterprise | Expertise & Leadership in Siliguri"
        description="Learn about Aarunkit Enterprise, led by Ankit Sha. Discover our mission to provide technical excellence in construction chemicals, waterproofing, and water treatment with 5+ years of experience."
      />
      {/* Hero Overlay Style */}
      <section className="relative py-32 bg-brand-primary overflow-hidden">
        <div className="absolute inset-0 opacity-20">
           <img 
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=2000" 
              className="w-full h-full object-cover"
              alt=""
           />
           <div className="absolute inset-0 bg-gradient-to-t from-brand-primary to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-brand-accent font-black text-[10px] uppercase tracking-[0.5em] block mb-6">5+ Years of Excellence</span>
            <h1 className="text-6xl lg:text-9xl font-black text-white mb-8 tracking-tighter leading-none">
              Engineering <br />
              <span className="text-brand-accent italic font-serif font-normal">Legacy.</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
             <div>
                <span className="text-brand-accent font-black text-[10px] uppercase tracking-[0.3em] block mb-6">Our DNA</span>
                <h2 className="text-4xl lg:text-5xl font-bold text-brand-primary mb-10 tracking-tighter leading-none">The Aarunkit <br />Philosophy.</h2>
                <div className="space-y-6 text-lg text-brand-muted font-medium leading-relaxed">
                  <p>
                    Aarunkit Enterprise, led by <span className="text-brand-primary font-bold">Ankit Sha</span>, was born from a singular vision: to bring scientific precision to India's construction and water treatment landscape.
                  </p>
                  <p>
                    We believe that structural integrity is not just about building; it's about preserving. By leveraging polymer chemistry and advanced filtration mechanics, we ensure that your investments survive the test of time and climate.
                  </p>
                </div>
             </div>
             
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-brand-bg p-8 border border-brand-border rounded-sm space-y-4">
                   <ShieldCheck className="text-brand-accent" size={32} />
                   <h3 className="font-bold text-brand-primary uppercase text-xs tracking-widest">Integrity</h3>
                   <p className="text-[10px] text-brand-muted leading-relaxed uppercase">Transparent audits and uncompromising chemical standards.</p>
                </div>
                <div className="bg-brand-primary p-8 rounded-sm space-y-4">
                   <Zap className="text-brand-accent" size={32} />
                   <h3 className="font-bold text-white uppercase text-xs tracking-widest">Innovation</h3>
                   <p className="text-[10px] text-white/40 leading-relaxed uppercase">Deploying the latest technical membranes and automated systems.</p>
                </div>
                <div className="col-span-2 bg-brand-accent p-12 flex flex-col justify-end min-h-[300px] relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                      <Target size={120} />
                   </div>
                   <h3 className="text-3xl font-bold text-brand-primary tracking-tighter mb-4">100+ Projects</h3>
                   <p className="text-sm font-bold text-brand-primary/60 uppercase tracking-widest">Delivered with technical excellence across West Bengal and beyond.</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      <Stats />

      {/* Expertise & Product Range Section */}
      <section className="py-24 bg-brand-primary text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-16">
            <span className="text-brand-accent font-black text-[10px] uppercase tracking-[0.3em] block mb-6">Our Capabilities</span>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tighter leading-none mb-6">Products & Work <br /><span className="text-brand-accent italic font-serif font-normal">Sectors.</span></h2>
            <p className="text-white/60 max-w-2xl text-lg font-light">We engineer solutions across four core pillars: Structural Waterproofing, Advanced Water Treatment, Swimming Pool Work and Equipment, and Fabrication Work.</p>
          </div>
          
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            <div className="bg-brand-primary border border-brand-border/20 p-10 hover:border-brand-accent transition-colors group">
              <h3 className="text-xl font-bold mb-4 flex border-b border-brand-border/20 pb-4 justify-between items-center group-hover:text-brand-accent transition-colors">
                Waterproofing Systems
                <span className="text-brand-accent font-serif italic text-2xl font-normal">01</span>
              </h3>
              <ul className="space-y-3 font-light text-sm text-white/70">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Crystalline Waterproofing</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> PU Liquid Membranes</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Bituminous Treatments</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Epoxy & Protective Coatings</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> High-Pressure Injection Grouting</li>
              </ul>
              <div className="pt-8 mt-8 border-t border-brand-border/20">
                <p className="text-[10px] uppercase tracking-widest text-brand-accent">Featured Work</p>
                <p className="text-sm font-bold mt-2">Basement & Foundation Sealing for Commercial Towers, Siliguri</p>
              </div>
            </div>

            <div className="bg-brand-primary border border-brand-border/20 p-10 hover:border-brand-accent transition-colors group">
              <h3 className="text-xl font-bold mb-4 flex border-b border-brand-border/20 pb-4 justify-between items-center group-hover:text-brand-accent transition-colors">
                Water Treatment
                <span className="text-brand-accent font-serif italic text-2xl font-normal">02</span>
              </h3>
              <ul className="space-y-3 font-light text-sm text-white/70">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Packaged RO Plants</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Domestic / Commercial RO</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> DM Plants (Mix Bed)</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Iron & Arsenic Removal</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Sewage Treatment (STP)</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Effluent Treatment Plant (ETP)</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Heavy Volume Water Softeners</li>
              </ul>
              <div className="pt-8 mt-8 border-t border-brand-border/20">
                <p className="text-[10px] uppercase tracking-widest text-brand-accent">Featured Work</p>
                <p className="text-sm font-bold mt-2">10,000 LPH Dual-Stage Filtration Plant for Processing Unit</p>
              </div>
            </div>

            <div className="bg-brand-primary border border-brand-border/20 p-10 hover:border-brand-accent transition-colors group">
              <h3 className="text-xl font-bold mb-4 flex border-b border-brand-border/20 pb-4 justify-between items-center group-hover:text-brand-accent transition-colors">
                Swimming Pool Work and Equipment
                <span className="text-brand-accent font-serif italic text-2xl font-normal">03</span>
              </h3>
              <ul className="space-y-3 font-light text-sm text-white/70">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> High-Rate Sand Filtration</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Automated Dosing Pumps</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Robotic Maintenance Cleaners</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Specialized Pool Chemicals</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Underwater LED Illumination</li>
              </ul>
            </div>

            <div className="bg-brand-primary border border-brand-border/20 p-10 hover:border-brand-accent transition-colors group">
              <h3 className="text-xl font-bold mb-4 flex border-b border-brand-border/20 pb-4 justify-between items-center group-hover:text-brand-accent transition-colors">
                Fabrication Work
                <span className="text-brand-accent font-serif italic text-2xl font-normal">04</span>
              </h3>
              <ul className="space-y-3 font-light text-sm text-white/70">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Stainless Steel (SS) Tanks</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Mild Steel (MS) Tanks</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Custom Structural Fabrication</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Plant Skids & Mounts</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-brand-accent shrink-0"></div> Industrial Piping Systems</li>
              </ul>
              <div className="pt-8 mt-8 border-t border-brand-border/20">
                <p className="text-[10px] uppercase tracking-widest text-brand-accent">Featured Work</p>
                <p className="text-sm font-bold mt-2">Custom SS Storage Tanks for Heavy Industry</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-brand-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
           <div className="grid lg:grid-cols-2 gap-24 items-center">
              <div className="relative">
                 <img 
                    src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200" 
                    className="w-full aspect-square object-cover transition-all duration-700" 
                    alt="Director Ankit Sha" 
                 />
                 <div className="absolute -bottom-8 -right-8 bg-brand-primary p-12 text-white shadow-2xl">
                    <p className="text-[9px] font-black uppercase tracking-[0.5em] text-brand-accent mb-4">Leadership</p>
                    <p className="text-3xl font-bold font-serif italic mb-2">Ankit Sha</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">Director & Chief Engineer</p>
                 </div>
              </div>
              
              <div>
                 <span className="text-brand-accent font-black text-[10px] uppercase tracking-[0.3em] block mb-6">Expertise Force</span>
                 <h2 className="text-4xl lg:text-5xl font-bold text-brand-primary mb-10 tracking-tighter">The Technical Force.</h2>
                 <p className="text-brand-muted text-lg leading-relaxed mb-12">
                   Our team consists of 50+ IRATA certified technicians and structural engineers specializing in high-pressure grouting and plant fabrication. Every member undergoes mandatory training from our technology partners like Vura.
                 </p>
                 
                 <div className="space-y-8">
                    <div className="flex gap-6 items-center">
                       <div className="w-2 h-2 bg-brand-accent rounded-full"></div>
                       <span className="text-xs font-black uppercase tracking-[0.2em] text-brand-primary">Certified Applicators</span>
                    </div>
                    <div className="flex gap-6 items-center">
                       <div className="w-2 h-2 bg-brand-accent rounded-full"></div>
                       <span className="text-xs font-black uppercase tracking-[0.2em] text-brand-primary">Process Engineers</span>
                    </div>
                    <div className="flex gap-6 items-center">
                       <div className="w-2 h-2 bg-brand-accent rounded-full"></div>
                       <span className="text-xs font-black uppercase tracking-[0.2em] text-brand-primary">Site Consultants</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </main>
  );
}
