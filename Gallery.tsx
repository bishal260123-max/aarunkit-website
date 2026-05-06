import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestore-utils';
import { MapPin, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl?: string;
  image?: string;
  location?: string;
  description?: string;
}

export default function Gallery() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project)));
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, 'projects');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  if (loading) {
    return (
      <div className="pt-48 min-h-screen bg-brand-bg flex flex-col items-center">
        <div className="w-12 h-12 border-4 border-brand-accent border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-8 text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted">Loading Portfolio...</p>
      </div>
    );
  }

  return (
    <main className="pt-24 min-h-screen bg-brand-bg">
      <SEO 
        title="Project Showcase | Aarunkit Enterprise Portfolio"
        description="Explore our visual documentation of industrial complexes, residential societies, and commercial infrastructure projects successfully completed across West Bengal."
      />
      {/* Hero Header */}
      <section className="bg-brand-primary py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <span className="text-brand-accent font-black text-[10px] uppercase tracking-[0.4em] block mb-6 px-4 border-l-2 border-brand-accent">Excellence in Action</span>
          <h1 className="text-5xl lg:text-8xl font-bold text-white tracking-tighter mb-8 leading-none">
            Project <br />
            <span className="text-brand-accent italic font-serif font-normal">Showcase.</span>
          </h1>
          <p className="text-white/50 max-w-2xl text-lg font-light leading-relaxed">
            A visual documentation of structural integrity and water purity achieved across industrial complexes, residential societies, and commercial infrastructure.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b border-brand-border sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-8 overflow-x-auto py-6 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap transition-all ${filter === cat ? 'text-brand-accent border-b-2 border-brand-accent pb-1' : 'text-brand-muted hover:text-brand-primary'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="aspect-[4/5] bg-gray-100 overflow-hidden relative">
                  <img 
                    src={(project.imageUrl || project.image) || undefined} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-primary/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                <div className="mt-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex items-center gap-1.5 text-[8px] font-black uppercase tracking-widest text-brand-accent bg-brand-primary px-2 py-1">
                      <Tag size={10} /> {project.category}
                    </span>
                    {project.location && (
                      <span className="flex items-center gap-1 text-[8px] font-bold text-brand-muted uppercase tracking-widest">
                        <MapPin size={10} className="text-brand-accent" /> {project.location}
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-brand-primary tracking-tight mb-4 group-hover:text-brand-accent transition-colors">
                    {project.title}
                  </h3>
                  {project.description && (
                    <p className="text-brand-muted text-xs font-light leading-relaxed mb-6 line-clamp-3">
                      {project.description}
                    </p>
                  )}
                  <div className="h-px w-12 bg-brand-accent/30 group-hover:w-full transition-all duration-500"></div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-24 border border-dashed border-brand-border">
              <p className="text-brand-muted text-[10px] font-bold uppercase tracking-[0.4em]">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-8">Have a similar project in mind?</h2>
          <Link to="/contact" className="inline-block bg-brand-accent text-brand-primary px-10 py-4 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white transition-all">
            Request Case Study
          </Link>
        </div>
      </section>
    </main>
  );
}
