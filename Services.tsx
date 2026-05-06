import { motion } from 'motion/react';
import { ArrowRight, Wrench, Microscope, Settings, Droplets } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const serviceGroups = [
  {
    title: "Structural Waterproofing Work",
    tagline: "End-to-end site execution and rectification.",
    icon: <Wrench className="text-brand-accent" size={32} />,
    services: [
      { 
        title: "Basement Raft & Retaining Wall", 
        desc: "Specialized double-layer membrane application and high-pressure chemical grouting for sub-level structures.",
        key: "Sub-structure Protection"
      },
      { 
        title: "Swimming Pool & Terrace", 
        desc: "Elastomeric PU coatings and ponding test verification to ensure zero-leakage in exposed areas.",
        key: "Exposed Surfaces"
      },
      { 
        title: "Expansion Joints", 
        desc: "Installation of specialized PU and Polysulfide sealants for flexible structural joints in bridges and buildings.",
        key: "Joints"
      },
      { 
        title: "Wall Dampness (Loona)", 
        desc: "Specialized 'Loona' treatment to eliminate salt efflorescence and permanent capillary dampness.",
        key: "Restoration"
      }
    ]
  },
  {
    title: "Water Plant Implementation",
    tagline: "Turnkey EPC solutions for purification facilities.",
    icon: <Settings className="text-brand-accent" size={32} />,
    services: [
      { 
        title: "Plant Fabrication (PWTS/PSTP)", 
        desc: "On-site assembly of RO, DM, and Sewage treatment plants with high-purity piping and automated controllers.",
        key: "EPC Execution"
      },
      { 
        title: "Annual Maintenance (AMC)", 
        desc: "Periodic media replacement, resin regeneration, and membrane cleaning for commercial plants.",
        key: "Operations"
      },
      { 
        title: "Industrial Effluent (ETP)", 
        desc: "Design and deployment of specialized systems for industrial waste water compliance.",
        key: "Environment"
      }
    ]
  },
  {
    title: "Technical Consultancy",
    tagline: "Scientific analysis and expert planning.",
    icon: <Microscope className="text-brand-accent" size={32} />,
    services: [
      { 
        title: "Moisture Entry Mapping", 
        desc: "Using advanced thermal imaging and humidity sensors to locate the root cause of structural issues.",
        key: "Analysis"
      },
      { 
        title: "System Design & BOQ", 
        desc: "Selection of specific chemicals and plant capacities based on raw water analysis and site load.",
        key: "Audit"
      }
    ]
  },
  {
    title: "Swimming Pool Solutions",
    tagline: "Total lifecycle pool engineering.",
    icon: <Droplets className="text-brand-accent" size={32} />,
    services: [
      { 
        title: "Pool Construction & Tiling", 
        desc: "Turnkey civil construction including high-pressure reinforced concrete work and epoxy tile layout.",
        key: "Building"
      },
      { 
        title: "Cleaning & Maintenance", 
        desc: "Professional pool vacuuming, chemical balancing (pH/Chlorine), and structural health monitoring.",
        key: "Care"
      },
      { 
        title: "Filtration Systems", 
        desc: "Installation of specialized sand filters, heat pumps, and automated circulation hardware.",
        key: "Equipment"
      }
    ]
  }
];

export default function Services() {
  return (
    <main className="pt-24 min-h-screen bg-brand-bg">
      <SEO 
        title="Specialized Engineering Services | Aarunkit Enterprise"
        description="Our technical team handles high-pressure waterproofing, swimming pool engineering, and turnkey water plant implementation (RO/ETP/STP) with certified precision."
      />
      {/* Header */}
      <section className="py-20 bg-brand-primary text-white relative">
        <div className="absolute top-0 right-0 w-1/4 h-full bg-brand-accent/5 -skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <span className="text-brand-accent font-black text-[10px] uppercase tracking-[0.4em] block mb-6">Execution Spectrum</span>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter mb-8 leading-tight">
            Specialized <br />
            <span className="text-brand-accent italic font-serif font-normal">Services.</span>
          </h1>
          <p className="text-white/50 max-w-2xl text-lg font-light leading-relaxed">
            From deep-injection waterproofing to turnkey water treatment facilities, our certified technical team handles projects with engineering precision.
          </p>
        </div>
      </section>

      {/* Services Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {serviceGroups.map((group, gIdx) => (
            <div key={gIdx} className="mb-32 last:mb-0">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 border-b border-brand-border pb-12">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-white border border-brand-border flex items-center justify-center">
                    {group.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl lg:text-4xl font-bold text-brand-primary tracking-tight">{group.title}</h2>
                    <p className="text-brand-accent text-[10px] uppercase font-black tracking-[0.3em] mt-2">{group.tagline}</p>
                  </div>
                </div>
                <div className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-muted">Phase 0{gIdx + 1}</div>
              </div>

              <div className={`grid md:grid-cols-2 ${group.services.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} gap-8`}>
                {group.services.map((service, sIdx) => (
                  <motion.div
                    key={sIdx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: sIdx * 0.1 }}
                    viewport={{ once: true }}
                    className="p-10 bg-white border border-brand-border hover:border-brand-accent transition-all duration-500 group flex flex-col h-full"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <span className="text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 bg-brand-primary text-white">{service.key}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-brand-primary mb-4 group-hover:text-brand-accent transition-colors">{service.title}</h3>
                    <p className="text-brand-muted text-sm leading-relaxed mb-8">
                      {service.desc}
                    </p>
                    <Link 
                      to={`/contact?service=${encodeURIComponent(service.title)}`} 
                      className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary group-hover:gap-5 transition-all mt-auto"
                    >
                      Book Site Survey <ArrowRight size={14} className="text-brand-accent" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-accent font-black text-[10px] uppercase tracking-[0.4em] block mb-6">Knowledge Base</span>
            <h2 className="text-4xl font-bold text-brand-primary tracking-tighter">Technical FAQs</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-brand-primary">What is "Loona" treatment?</h3>
              <p className="text-brand-muted text-sm leading-relaxed font-light">"Loona" or efflorescence is the white salty deposit on walls caused by mineral migration. Our treatment involves deep-stripping the surface and applying specialized salt-inhibitors and micro-crystalline coatings to block it permanently.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-brand-primary">How long does an RO membrane last?</h3>
              <p className="text-brand-muted text-sm leading-relaxed font-light">In industrial settings, a membrane typically lasts 1.5 to 2 years depending on the raw water quality (TDS levels). Periodic CIP (Cleaning In Place) can extend this life significantly.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-brand-primary">Do you provide site surveys?</h3>
              <p className="text-brand-muted text-sm leading-relaxed font-light">Yes, we provide scientific site audits using moisture meters and thermal scanners to determine the exact source of leakage before recommending a chemical system.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-brand-primary">Is Epoxy flooring suitable for homes?</h3>
              <p className="text-brand-muted text-sm leading-relaxed font-light">While Epoxy is industrial-grade, it is excellent for garages, balconies, or utility areas due to its seamless, waterproof, and chemical-resistant properties. We offer various decorative finishes for residential use.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--color-brand-accent)_0%,_transparent_70%)]"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-10 tracking-tighter">Ready to secure your project?</h2>
          <Link 
            to="/contact" 
            className="inline-block bg-brand-accent text-brand-primary px-12 py-5 text-xs font-black uppercase tracking-[0.3em] hover:bg-white transition-all"
          >
            Initiate Technical Audit
          </Link>
        </div>
      </section>
    </main>
  );
}
