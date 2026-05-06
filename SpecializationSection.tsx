import { motion } from 'motion/react';
import { Shield, Zap, Droplets, Hammer, Ruler, HardHat, Layers } from 'lucide-react';

const specs = [
  {
    title: "Structural Waterproofing",
    desc: "Complete protection for Terrace, Tank, and Basement architectures using multi-layer membrane systems.",
    icon: <Shield size={32} />,
    color: "bg-blue-500/10",
    textColor: "text-blue-600",
    size: "md:col-span-2 md:row-span-1"
  },
  {
    title: "Water Purification",
    desc: "Industrial ETP, Packaged RO Plants, and Commercial Water Treatment systems.",
    icon: <Droplets size={24} />,
    color: "bg-cyan-500/10",
    textColor: "text-cyan-600",
    size: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Industrial Fabrication",
    desc: "Custom SS and MS Storage Tanks, Plant Skids, and Structural Fabrication.",
    icon: <Hammer size={24} />,
    color: "bg-emerald-500/10",
    textColor: "text-emerald-600",
    size: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Wall Dampness",
    desc: "Specialized Loona treatment to eliminate salt efflorescence and moisture permanently.",
    icon: <Droplets size={24} />,
    color: "bg-cyan-500/10",
    textColor: "text-cyan-600",
    size: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Tile & Epoxy Systems",
    desc: "Industrial-grade high-bond adhesives and epoxy grouts for heavy-duty floor and wall applications.",
    icon: <Hammer size={32} />,
    color: "bg-emerald-500/10",
    textColor: "text-emerald-600",
    size: "md:col-span-2 md:row-span-1"
  },
  {
    title: "Technical Audits",
    desc: "Site compatibility analysis and audits.",
    icon: <HardHat size={24} />,
    color: "bg-rose-500/10",
    textColor: "text-rose-600",
    size: "md:col-span-1 md:row-span-1"
  }
];

export default function SpecializationSection() {
  return (
    <section id="services" className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 text-left">
          <div className="max-w-2xl">
            <span className="text-brand-accent font-bold text-[10px] uppercase tracking-[0.3em] block mb-4">Core Expertise</span>
            <h2 className="text-4xl lg:text-6xl font-bold text-brand-primary leading-tight">
              Specialized Solutions for <br />
              <span className="text-brand-muted italic font-serif">Structural Integrity</span>
            </h2>
          </div>
          <p className="text-brand-muted max-w-sm text-sm leading-relaxed">
            From foundation to terrace, we deploy advanced chemical engineering and application expertise to protect your investments against the elements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[240px]">
          {specs.map((spec, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`${spec.size} group relative overflow-hidden bg-white border border-brand-border p-8 hover:border-brand-accent/50 transition-all duration-500 hover:shadow-xl rounded-sm`}
            >
              <div className={`w-12 h-12 ${spec.color} ${spec.textColor} flex items-center justify-center rounded-sm mb-6 group-hover:scale-110 transition-transform duration-500`}>
                {spec.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-primary mb-3">{spec.title}</h3>
              <p className="text-xs text-brand-muted leading-relaxed group-hover:text-brand-primary transition-colors">
                {spec.desc}
              </p>
              
              <div className="absolute bottom-6 right-8 opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 duration-500">
                <div className="text-brand-accent">
                  <Zap size={20} fill="currentColor" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
