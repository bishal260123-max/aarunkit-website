import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function Stats() {
  const [stats, setStats] = useState([
    { label: "Projects Completed", value: "100+", suffix: "Expertly executed across India" },
    { label: "ISO Standards", value: "100%", suffix: "Material compliance guaranteed" },
    { label: "Service Legacy", value: "5+", suffix: "Years of engineering excellence" },
    { label: "Specialty Chemicals", value: "25+", suffix: "Exclusive technical partnerships" },
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'settings', 'global'));
        if (docSnap.exists()) {
          const data = docSnap.data();
          setStats([
            { label: data.stat1_label || "Projects Completed", value: data.stat1_value || "100+", suffix: "Expertly executed across India" },
            { label: data.stat2_label || "ISO Standards", value: data.stat2_value || "100%", suffix: "Material compliance guaranteed" },
            { label: data.stat3_label || "Service Legacy", value: data.stat3_value || "5+", suffix: "Years of engineering excellence" },
            { label: data.stat4_label || "Specialty Chemicals", value: data.stat4_value || "25+", suffix: "Exclusive technical partnerships" },
          ]);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <section className="bg-brand-primary py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="text-4xl lg:text-6xl font-bold text-white mb-2 font-serif italic tracking-tighter">
                {stat.value}
              </div>
              <div className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-accent mb-4">
                {stat.label}
              </div>
              <p className="text-white/40 text-xs leading-relaxed max-w-[160px]">
                {stat.suffix}
              </p>
              
              {idx !== stats.length - 1 && (
                <div className="hidden lg:block absolute top-0 -right-4 w-[1px] h-full bg-white/10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
