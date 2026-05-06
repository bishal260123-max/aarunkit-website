import React, { useEffect, useState } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Download, FileText, LayoutGrid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SEO from '../components/SEO';

interface Brochure {
  id: string;
  title: string;
  category: string;
  description: string;
  fileUrl: string;
  thumbnailUrl?: string;
  createdAt?: string;
}

export default function Brochures() {
  const [brochures, setBrochures] = useState<Brochure[]>([]);
  const [categories, setCategories] = useState<{id: string, name: string}[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const bQuery = query(collection(db, 'brochures'), orderBy('createdAt', 'desc'));
        const bSnapshot = await getDocs(bQuery);
        setBrochures(bSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Brochure)));

        const cQuery = query(collection(db, 'brochureCategories'), orderBy('name'));
        const cSnapshot = await getDocs(cQuery);
        setCategories(cSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any)));
      } catch (error) {
        console.error("Error fetching library data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredBrochures = activeCategory === 'All' 
    ? brochures 
    : brochures.filter(b => (b.category || 'Others') === activeCategory);

  return (
    <div className="pt-24 pb-20 bg-brand-bg min-h-screen">
      <SEO 
        title="Technical Library & Brochures | Aarunkit Enterprise"
        description="Download corporate profiles, technical datasheets, and service catalogs. Essential resources for engineers, architects, and project managers."
      />
      {/* Hero Section */}
      <section className="px-6 mb-16">
        <div className="max-w-7xl mx-auto border-l border-brand-accent pl-8 py-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-accent mb-4 block">
              Resources & Library
            </span>
            <h1 className="text-5xl sm:text-7xl font-bold text-brand-primary leading-[0.9] mb-8">
              Technical <br />
              <span className="text-brand-accent italic font-serif font-normal">Brochures.</span>
            </h1>
            <p className="text-brand-muted max-w-xl text-lg font-light leading-relaxed">
              Explore our comprehensive library of corporate profiles, technical datasheets, and service catalogs designed for engineers and project leads.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Control Bar */}
      <section className="px-6 mb-12">
        <div className="max-w-7xl mx-auto border-b border-brand-border pb-6 overflow-x-auto no-scrollbar scroll-smooth">
          <div className="flex justify-between items-end gap-12">
            <div className="flex gap-8 whitespace-nowrap">
              <button
                onClick={() => setActiveCategory('All')}
                className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all pb-2 border-b-2 ${
                  activeCategory === 'All' ? 'border-brand-accent text-brand-primary' : 'border-transparent text-brand-muted hover:text-brand-primary'
                }`}
              >
                All
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all pb-2 border-b-2 ${
                    activeCategory === cat.name ? 'border-brand-accent text-brand-primary' : 'border-transparent text-brand-muted hover:text-brand-primary'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            <div className="hidden sm:flex items-center gap-4 pb-2">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-1 transition-colors ${viewMode === 'grid' ? 'text-brand-accent' : 'text-brand-muted hover:text-brand-primary'}`}
              >
                <LayoutGrid size={18} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-1 transition-colors ${viewMode === 'list' ? 'text-brand-accent' : 'text-brand-muted hover:text-brand-primary'}`}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 opacity-20">
              <div className="w-12 h-12 border-2 border-brand-accent border-t-transparent rounded-full animate-spin mb-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">Accessing Library...</span>
            </div>
          ) : filteredBrochures.length === 0 ? (
            <div className="text-center py-32 border border-dashed border-brand-border">
              <FileText className="mx-auto text-brand-muted mb-4 opacity-20" size={48} />
              <p className="text-sm font-bold text-brand-muted uppercase tracking-widest">No documents found in this category.</p>
              <button onClick={() => setActiveCategory('All')} className="text-[9px] text-brand-accent mt-4 font-black uppercase tracking-widest hover:underline underline-offset-4">Reset Filters</button>
            </div>
          ) : (
            <div className={viewMode === 'grid' ? 
              "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" : 
              "space-y-4"
            }>
              <AnimatePresence mode="popLayout">
                {filteredBrochures.map((brochure, index) => (
                  <motion.div
                    key={brochure.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className={`group bg-white border border-brand-border hover:border-brand-accent transition-all duration-500 overflow-hidden ${
                      viewMode === 'list' ? 'flex items-center p-4' : 'flex flex-col'
                    }`}
                  >
                    {/* Thumbnail */}
                    <div className={`${
                      viewMode === 'list' ? 'w-20 h-20 mr-6 shrink-0' : 'aspect-[4/5] w-full'
                    } overflow-hidden bg-brand-bg relative`}>
                      {brochure.thumbnailUrl ? (
                        <img 
                          src={brochure.thumbnailUrl} 
                          alt={brochure.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-brand-primary p-6">
                           <div className="w-full h-full border border-brand-primary/10 flex items-center justify-center">
                             <FileText size={viewMode === 'list' ? 24 : 48} className="opacity-10" />
                           </div>
                        </div>
                      )}
                      <a 
                        href={brochure.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/60 transition-all duration-500 flex items-center justify-center backdrop-blur-0 group-hover:backdrop-blur-sm"
                      >
                        <div className="flex flex-col items-center gap-1 translate-y-4 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100">
                          <Download className="text-white" size={24} />
                          <span className="text-[8px] font-black text-white uppercase tracking-[0.2em]">Open</span>
                        </div>
                      </a>
                    </div>

                    {/* Info */}
                    <div className={`p-5 ${viewMode === 'list' ? 'flex-grow p-0' : ''}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[8px] font-black text-brand-accent uppercase tracking-[0.2em]">
                          {brochure.category || 'Others'}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-brand-border" />
                        <span className="text-[8px] text-brand-muted uppercase font-bold tracking-widest leading-none">
                          PDF
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-brand-primary mb-2 leading-tight group-hover:text-brand-accent transition-colors line-clamp-1">
                        {brochure.title}
                      </h3>
                      {brochure.description && (
                        <p className="text-[11px] text-brand-muted font-light leading-relaxed mb-4 line-clamp-2">
                          {brochure.description}
                        </p>
                      )}
                      
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-brand-border">
                        <a 
                          href={brochure.fileUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex-1 bg-brand-primary text-white text-[9px] font-black uppercase tracking-[0.2em] py-2.5 flex items-center justify-center gap-2 hover:bg-brand-accent transition-all"
                        >
                          <Download size={12} /> Download
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* Footer Branding */}
      <section className="mt-32 px-6">
        <div className="max-w-7xl mx-auto border-t border-brand-border pt-12 flex flex-col md:flex-row justify-between items-center gap-8 opacity-30">
          <p className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">
            All documents are proprietary property of AARUNKIT ENTERPRISE.
          </p>
          <div className="flex gap-12">
             <div className="text-right">
                <p className="text-[9px] font-black uppercase tracking-widest">Catalog Version</p>
                <p className="text-[10px] font-bold">V 2.1.0-2024</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
