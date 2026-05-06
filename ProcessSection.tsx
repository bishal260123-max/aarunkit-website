import { motion } from 'motion/react';
import { Search, PenTool, HardHat, ShieldCheck } from 'lucide-react';

const steps = [
  {
    icon: <Search size={24} />,
    title: "Site Audit",
    desc: "Rigorous technical analysis of structural vulnerabilities and moisture entry points."
  },
  {
    icon: <PenTool size={24} />,
    title: "Engineering",
    desc: "Selection of specialty chemical systems tailer-made for the project's specific load and climate."
  },
  {
    icon: <HardHat size={24} />,
    title: "Deep Application",
    desc: "Certified application by experts using precision injection and membrane deployment tools."
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "System Guard",
    desc: "Final testing and performance monitoring to ensure long-term structural integrity."
  }
];

export default function ProcessSection() {
  return (
    <section className="py-24 bg-brand-bg md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-20 text-center">
          <span className="text-brand-accent font-bold text-[10px] uppercase tracking-[0.4em] block mb-4">Methodology</span>
          <h2 className="text-4xl lg:text-6xl font-bold text-brand-primary tracking-tighter">The Restoration Cycle</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative text-center group"
            >
              <div className="w-20 h-20 bg-white border border-brand-border rounded-full flex items-center justify-center mx-auto mb-8 group-hover:border-brand-accent transition-colors relative z-10">
                <div className="text-brand-primary group-hover:text-brand-accent transition-colors">
                  {step.icon}
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
                  0{idx + 1}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-brand-primary mb-4">{step.title}</h3>
              <p className="text-brand-muted text-sm leading-relaxed px-4">
                {step.desc}
              </p>
              
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-1/2 w-full h-[1px] bg-brand-border -z-0"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
