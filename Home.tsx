import Hero from '../components/Hero';
import Stats from '../components/Stats';
import PartnersSection from '../components/PartnersSection';
import ProjectGallery from '../components/ProjectGallery';
import ProcessSection from '../components/ProcessSection';
import ContactSection from '../components/ContactSection';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <>
      <SEO 
        title="Aarunkit Enterprise | Structural Waterproofing, Water Treatment & Fabrication"
        description="Aarunkit Enterprise provides premium industrial solutions for structural waterproofing, RO/ETP plants, and custom fabrication work (SS/MS Tanks). Regional leaders in specialty engineering."
      />
      <Hero />
      <Stats />
      <PartnersSection />
      
      {/* Technical Overview (Bento Grid) */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#030712 1px, transparent 1px), linear-gradient(90deg, #030712 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
           <div className="mb-20">
              <span className="text-brand-accent font-black text-[10px] uppercase tracking-[0.4em] block mb-6">Expertise Pillar</span>
              <h2 className="text-5xl lg:text-8xl font-bold text-brand-primary tracking-tighter leading-[0.85] max-w-4xl">
                 Aarunkit <br />
                 <span className="text-brand-accent italic font-serif font-normal">Enterprise.</span>
              </h2>
           </div>

           <div className="grid lg:grid-cols-12 gap-px bg-brand-border border border-brand-border overflow-hidden">
              {/* Primary Content Card */}
              <div className="lg:col-span-8 bg-white p-10 lg:p-16 flex flex-col justify-between group">
                 <div>
                    <h3 className="text-2xl font-bold text-brand-primary mb-6 tracking-tight">Regional Hub for Infrastructure Preservation</h3>
                    <p className="text-brand-muted text-lg font-light leading-relaxed max-w-2xl">
                       Aarunkit Enterprise leads the Northeast regional market in specialty construction chemicals, water treatment, and custom fabrication. Our approach ensures structural safety, resource purity, and industrial scale storage solutions, serving as the authorized technical hub for leading global brands.
                    </p>
                 </div>
                 <div className="mt-12 flex flex-wrap gap-8">
                    <Link to="/services" className="group/link inline-flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary">
                       Explore Engineering <div className="w-8 h-px bg-brand-accent group-hover/link:w-12 transition-all"></div>
                    </Link>
                    <Link to="/products" className="group/link inline-flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary">
                       Chemical Catalog <div className="w-8 h-px bg-brand-accent group-hover/link:w-12 transition-all"></div>
                    </Link>
                 </div>
              </div>

              {/* Stats Card */}
              <div className="lg:col-span-4 bg-brand-bg p-10 flex flex-col justify-center items-center text-center">
                 <div className="mb-4">
                    <span className="text-6xl font-bold text-brand-primary tracking-tighter">5+</span>
                 </div>
                 <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-accent mb-2">Years active</p>
                 <p className="text-xs text-brand-muted font-medium">Regional Engineering Excellence</p>
              </div>

              {/* Feature Cards Column */}
              <div className="lg:col-span-4 bg-white p-10 border-t border-brand-border lg:border-t-0">
                 <h4 className="text-xs font-black uppercase tracking-widest text-brand-primary mb-4">Chemical Systems</h4>
                 <p className="text-sm text-brand-muted font-light leading-relaxed mb-6">Polymer-modified mortars, crystalline waterproofing, and high-strength grouts from industry leaders.</p>
                 <div className="h-px w-12 bg-brand-accent"></div>
              </div>

              <div className="lg:col-span-4 bg-brand-bg p-10 border-t lg:border-t-0 border-l lg:border-l-brand-border">
                 <h4 className="text-xs font-black uppercase tracking-widest text-brand-primary mb-4">Water & Fabrication</h4>
                 <p className="text-sm text-brand-muted font-light leading-relaxed mb-6">Custom-engineered RO/ETP plants and industrial SS/MS storage fabrication for heavy duty use.</p>
                 <div className="h-px w-12 bg-brand-accent"></div>
              </div>

              <div className="lg:col-span-4 bg-white p-10 border-t border-brand-border">
                 <h4 className="text-xs font-black uppercase tracking-widest text-brand-primary mb-4">Technical Hub</h4>
                 <p className="text-sm text-brand-muted font-light leading-relaxed mb-6">Authorized technical support and applicator network covering Siliguri and beyond.</p>
                 <div className="h-px w-12 bg-brand-accent"></div>
              </div>
           </div>
        </div>
      </section>

      <ProcessSection />
      <ProjectGallery />
      <ContactSection />
      
      {/* Call to action overview */}
      <section className="py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-brand-primary mb-8 tracking-tight">Ready to consult with our structural experts?</h2>
            <Link to="/contact" className="inline-block bg-brand-primary text-white px-10 py-4 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-brand-accent transition-all">
               Start A Conversation
            </Link>
        </div>
      </section>
    </>
  );
}
