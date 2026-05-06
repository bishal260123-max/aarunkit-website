import { motion } from 'motion/react';

const partners = [
  { name: "Vura", logo: "" },
  { name: "Dr. Fixit", logo: "https://www.drfixit.co.in/images/drfixit-logo.png" },
  { name: "Pidilite", logo: "https://www.pidilite.com/wp-content/themes/pidilite/assets/images/pidilite-logo.png" },
  { name: "Asian Paints", logo: "https://www.asianpaints.com/content/dam/asianpaints/logos/ap-logo-new.png" },
];

export default function PartnersSection() {
  return (
    <section className="py-16 bg-white border-y border-brand-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="shrink-0">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-muted">Authorized Technology Partners</p>
          </div>
          <div className="flex-1 flex flex-wrap items-center justify-center gap-12 lg:justify-end opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Using text representation if logos are hard to fetch reliably in preview, but for aesthetics I'll use placeholders that look like logos */}
             {partners.map((partner, idx) => (
               <div key={idx} className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 bg-brand-accent rounded-full"></div>
                 <span className="text-sm font-black uppercase tracking-widest text-brand-primary">{partner.name}</span>
               </div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
}
