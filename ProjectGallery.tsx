import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestore-utils';
import { ArrowRight } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description?: string;
  location?: string;
}

export default function ProjectGallery() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      const path = 'projects';
      try {
        const querySnapshot = await getDocs(collection(db, path));
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
        setProjects(data);
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, path);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) return null;
  if (projects.length === 0) return null;

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16 flex items-baseline justify-between">
          <div className="max-w-2xl">
            <span className="text-brand-accent font-bold text-[10px] uppercase tracking-[0.3em] block mb-4">Structural Showcase</span>
            <h2 className="text-4xl lg:text-6xl font-bold text-brand-primary tracking-tighter leading-none">Engineering <br/><span className="text-brand-accent italic font-serif font-normal text-brand-muted">Excellence.</span></h2>
          </div>
          <p className="hidden md:block text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted">100+ Projects</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden bg-brand-primary h-[500px] border border-brand-border hover:border-brand-accent transition-all duration-700"
            >
              <img 
                src={project.imageUrl || undefined} 
                alt={project.title}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-40 transition-all duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-12 bottom-12 flex flex-col justify-end transition-all duration-700 group-hover:-translate-y-4">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-[9px] font-black text-brand-accent uppercase tracking-[0.4em] bg-brand-primary px-4 py-2 border border-brand-accent/20">{project.category}</span>
                  <div className="h-[1px] w-12 bg-brand-accent/30 group-hover:w-24 transition-all duration-700"></div>
                </div>
                <h3 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-[0.9] tracking-tighter">{project.title}</h3>
                {project.location && (
                  <p className="text-xs uppercase font-bold tracking-[0.2em] text-white/40 border-t border-white/5 pt-6 mt-4">{project.location}</p>
                )}
              </div>
              
              <div className="absolute top-12 right-12 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 bg-brand-accent flex items-center justify-center text-brand-primary">
                  <ArrowRight size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
