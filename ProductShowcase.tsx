import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestore-utils';
import { Package, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Product {
  id: string;
  name: string;
  categoryId: string;
  imageUrl?: string;
  image?: string;
  description?: string;
  brand?: string;
  type?: string;
  capacity?: string;
}

interface Category {
  id: string;
  title: string;
}

export default function ProductShowcase() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const catSnapshot = await getDocs(collection(db, 'productCategories'));
        const catMap: Record<string, string> = {};
        catSnapshot.docs.forEach(doc => {
          catMap[doc.id] = (doc.data() as Category).title;
        });
        setCategories(catMap);

        const prodSnapshot = await getDocs(collection(db, 'products'));
        const data = prodSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setProducts(data);
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, 'inventory');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <section id="products" className="py-24 bg-white text-center">
      <div className="animate-pulse flex flex-col items-center">
        <div className="h-8 w-48 bg-gray-200 mb-4 rounded"></div>
        <div className="h-4 w-32 bg-gray-100 rounded"></div>
      </div>
    </section>
  );

  if (products.length === 0) return null;

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-brand-accent font-bold text-[10px] uppercase tracking-[0.3em] block mb-4">Product Inventory</span>
            <h2 className="text-4xl lg:text-6xl font-bold text-brand-primary tracking-tight leading-none">Specialty Chemicals & <br/><span className="text-brand-accent italic font-serif font-normal">Industrial Systems</span></h2>
          </div>
          <p className="text-brand-muted max-w-sm text-sm leading-relaxed">
            Engineered solutions for industrial complexes, hospitals, and high-rise commercial architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              viewport={{ once: true }}
              className="group bg-white border border-brand-border hover:border-brand-accent transition-all duration-500 overflow-hidden flex flex-col"
            >
              <div className="aspect-square w-full overflow-hidden bg-[#F9F9F9] relative">
                <img 
                  src={(product.imageUrl || product.image) || undefined} 
                  alt={product.name}
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-700 mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
                <Link
                  to={`/contact?service=${encodeURIComponent('Product: ' + product.name)}`}
                  className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/60 transition-all duration-500 flex items-center justify-center backdrop-blur-0 group-hover:backdrop-blur-sm"
                >
                  <div className="flex flex-col items-center gap-1 translate-y-4 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100">
                    <Package className="text-white" size={24} />
                    <span className="text-[8px] font-black text-white uppercase tracking-[0.2em]">Inquire</span>
                  </div>
                </Link>
              </div>
              
              <div className="p-5 flex flex-col flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[8px] font-black text-brand-accent uppercase tracking-[0.2em]">
                    {categories[product.categoryId] || 'Product'}
                  </span>
                  {product.brand && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-brand-border" />
                      <span className="text-[8px] text-brand-muted uppercase font-bold tracking-widest leading-none">
                        {product.brand}
                      </span>
                    </>
                  )}
                </div>
                <h3 className="text-sm font-bold text-brand-primary mb-2 leading-tight group-hover:text-brand-accent transition-colors line-clamp-1">{product.name}</h3>
                <p className="text-[11px] text-brand-muted font-light leading-relaxed mb-4 line-clamp-2">
                  {product.description}
                </p>
                
                {product.capacity && (
                  <div className="mb-4">
                    <span className="text-[8px] font-black bg-brand-bg text-brand-primary px-2 py-1 uppercase tracking-widest">
                      Cap: {product.capacity}
                    </span>
                  </div>
                )}
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-brand-border">
                  <Link 
                    to={`/contact?service=${encodeURIComponent('Product: ' + product.name)}`}
                    className="w-full bg-brand-primary text-white text-[9px] font-black uppercase tracking-[0.2em] py-2.5 flex items-center justify-center gap-2 hover:bg-brand-accent transition-all"
                  >
                    Product Inquiry <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
