import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestore-utils';
import { ArrowRight, Droplets, Shield, Settings, Package, LayoutGrid, List } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

interface Product {
  id: string;
  name: string;
  categoryId: string;
  description?: string;
  desc?: string;
  imageUrl?: string;
  image?: string;
  brand?: string;
  capacity?: string;
  type?: string;
}

interface Category {
  id: string;
  title: string;
  description: string;
  items: Product[];
}

const getIcon = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes('waterproofing')) return <Shield className="text-brand-accent" size={32} />;
  if (t.includes('treatment') || t.includes('water')) return <Droplets className="text-brand-accent" size={32} />;
  if (t.includes('pool')) return <Settings className="text-brand-accent" size={32} />;
  return <Package className="text-brand-accent" size={32} />;
};

export default function Products() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const catSnap = await getDocs(query(collection(db, 'productCategories'), orderBy('title')));
        const prodSnap = await getDocs(collection(db, 'products'));
        
        const prods = prodSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        const cats = catSnap.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            title: data.title,
            description: data.description,
            items: prods.filter(p => p.categoryId === doc.id)
          } as Category;
        });

        setCategories(cats);
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, 'products');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredCategories = selectedCategoryId === 'all' 
    ? categories 
    : categories.filter(c => c.id === selectedCategoryId);

  if (loading) {
    return (
      <div className="pt-48 min-h-screen bg-brand-bg flex flex-col items-center">
        <div className="w-12 h-12 border-4 border-brand-accent border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-8 text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted">Indexing Inventory...</p>
      </div>
    );
  }

  return (
    <main className="pt-24 pb-20 min-h-screen bg-brand-bg">
      <SEO 
        title="Industrial Products & Chemicals | Aarunkit Enterprise"
        description="Browse our technical catalog of industrial-grade waterproofing chemicals, RO plants, and swimming pool hardware. Sourced from technology leaders like Vura."
      />
      {/* Header */}
      <section className="px-6 mb-16">
        <div className="max-w-7xl mx-auto border-l border-brand-accent pl-8 py-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-accent mb-4 block">
              Our Inventory
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold text-brand-primary tracking-tighter mb-8 leading-[0.9]">
              List of <br />
              <span className="text-brand-accent italic font-serif font-normal">Products.</span>
            </h1>
            <p className="text-brand-muted max-w-xl text-lg font-light leading-relaxed">
              A comprehensive hub for industrial-grade chemicals and engineered hardware systems sourced from global technology leaders.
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
                onClick={() => setSelectedCategoryId('all')}
                className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all pb-2 border-b-2 ${
                  selectedCategoryId === 'all' ? 'border-brand-accent text-brand-primary' : 'border-transparent text-brand-muted hover:text-brand-primary'
                }`}
              >
                All
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all pb-2 border-b-2 ${
                    selectedCategoryId === cat.id ? 'border-brand-accent text-brand-primary' : 'border-transparent text-brand-muted hover:text-brand-primary'
                  }`}
                >
                  {cat.title}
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

      {/* Categories */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          {categories.length === 0 ? (
            <div className="text-center py-20 bg-white border border-brand-border border-dashed">
              <Package size={48} className="mx-auto text-brand-border mb-6" />
              <h2 className="text-xl font-bold text-brand-primary mb-2">Inventory Initializing</h2>
              <p className="text-brand-muted text-xs uppercase tracking-widest max-w-xs mx-auto">Our digital catalog is currently being updated with new industrial solutions.</p>
            </div>
          ) : (
            filteredCategories.map((category, idx) => (
              <div key={category.id} className="mb-24 last:mb-0">
                <div className="flex items-center gap-6 mb-12">
                  <div className="w-12 h-12 bg-white border border-brand-border flex items-center justify-center rounded-sm">
                    {getIcon(category.title)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-brand-primary tracking-tight">{category.title}</h2>
                    <p className="text-brand-muted text-xs mt-1 uppercase tracking-widest font-medium">{category.description}</p>
                  </div>
                </div>

                <div className={viewMode === 'grid' ? 
                  "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" : 
                  "space-y-4"
                }>
                  {category.items.length === 0 ? (
                    <div className="col-span-full py-12 border border-brand-border border-dashed text-center">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-muted">Items currently being cataloged</p>
                    </div>
                  ) : (
                    <AnimatePresence mode="popLayout">
                      {category.items.map((item, itemIdx) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ delay: itemIdx * 0.05, duration: 0.4 }}
                          viewport={{ once: true }}
                          className={`group bg-white border border-brand-border hover:border-brand-accent transition-all duration-500 overflow-hidden ${
                            viewMode === 'list' ? 'flex items-center p-4' : 'flex flex-col'
                          }`}
                        >
                          {/* Image Container */}
                          <div className={`${
                            viewMode === 'list' ? 'w-20 h-20 mr-4 shrink-0' : 'aspect-square w-full'
                          } overflow-hidden bg-[#F9F9F9] relative`}>
                            <img 
                              src={(item.imageUrl || item.image) || undefined} 
                              alt={item.name} 
                              className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-700 mix-blend-multiply" 
                              referrerPolicy="no-referrer"
                            />
                            <Link
                              to={`/contact?service=${encodeURIComponent('Product: ' + item.name)}`}
                              className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/60 transition-all duration-500 flex items-center justify-center backdrop-blur-0 group-hover:backdrop-blur-sm"
                            >
                              <div className="flex flex-col items-center gap-1 translate-y-4 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100">
                                <Package className="text-white" size={viewMode === 'list' ? 16 : 24} />
                                <span className="text-[8px] font-black text-white uppercase tracking-[0.2em]">Inquire</span>
                              </div>
                            </Link>
                          </div>

                          <div className={`p-5 flex flex-col flex-1 ${viewMode === 'list' ? 'p-0' : ''}`}>
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <span className="text-[8px] font-black text-brand-accent uppercase tracking-[0.2em]">
                                {item.type || 'Product'}
                              </span>
                              {item.brand && (
                                <>
                                  <span className="w-1 h-1 rounded-full bg-brand-border" />
                                  <span className="text-[8px] text-brand-muted uppercase font-bold tracking-widest leading-none">
                                    {item.brand}
                                  </span>
                                </>
                              )}
                            </div>
                            <h3 className="text-sm font-bold text-brand-primary mb-2 leading-tight group-hover:text-brand-accent transition-colors line-clamp-1">
                              {item.name}
                            </h3>
                            <p className="text-[11px] text-brand-muted font-light leading-relaxed mb-4 line-clamp-2">
                              {item.description || item.desc}
                            </p>

                            {item.capacity && (
                              <div className="mb-4">
                                <span className="text-[8px] font-black bg-brand-bg text-brand-primary px-2 py-1 uppercase tracking-widest">
                                  Cap: {item.capacity}
                                </span>
                              </div>
                            )}
                            
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-brand-border">
                              <Link 
                                to={`/contact?service=${encodeURIComponent('Product: ' + item.name)}`}
                                className={`${viewMode === 'list' ? 'px-6' : 'w-full'} bg-brand-primary text-white text-[9px] font-black uppercase tracking-[0.2em] py-2.5 flex items-center justify-center gap-2 hover:bg-brand-accent transition-all`}
                              >
                                Product Inquiry <ArrowRight size={12} />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
