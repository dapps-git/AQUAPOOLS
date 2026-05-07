import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import { motion } from 'framer-motion';
import { Search, Package, ChevronRight, ArrowLeft } from 'lucide-react';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await API.get('/products');
        setProducts(data);
      } catch (err) {
        console.error('Error fetching products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(p => {
    const matchesFilter = filter === 'All' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-20 pb-20 bg-transparent">
      <div className="container mx-auto px-6 mt-8">
        {/* New Filter Bar */}
        <div className="flex flex-col md:flex-row gap-0 items-stretch mb-10 border border-slate-200 bg-white shadow-sm">
          <div className="relative flex-1 border-r border-slate-200">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/20" size={18} />
            <input
              type="text"
              placeholder="SEARCH PRODUCTS..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 outline-none text-[11px] font-bold uppercase tracking-widest placeholder:text-slate-300"
            />
          </div>
          
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-6 py-4 border-r border-slate-200 outline-none text-[11px] font-bold uppercase tracking-widest text-primary bg-transparent cursor-pointer appearance-none min-w-[200px]"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat === 'All' ? 'ALL CATEGORIES' : cat.toUpperCase()}</option>
            ))}
          </select>

          <select 
            className="px-6 py-4 border-r border-slate-200 outline-none text-[11px] font-bold uppercase tracking-widest text-primary bg-transparent cursor-pointer appearance-none min-w-[200px]"
          >
            <option>SELECT BRAND</option>
            {[...new Set(products.map(p => p.brand))].map(brand => (
              <option key={brand} value={brand}>{brand.toUpperCase()}</option>
            ))}
          </select>

          <button className="px-6 py-4 bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="animate-pulse bg-white/50 h-96"></div>
              ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((p, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                key={p._id}
                className="group bg-white overflow-hidden border border-primary/5 hover:shadow-2xl transition-all duration-300"
              >
                <Link to={`/products/${p._id}`}>
                  <div className="relative h-56 overflow-hidden bg-slate-50">
                    {p.images && p.images[0] ? (
                      <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-200"><Package size={48} /></div>
                    )}
                    {p.badge && p.badge !== 'None' && p.badge !== 'NO BADGE' && (
                      <div className="absolute top-3 left-3 bg-accent text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg z-10">
                        {p.badge}
                      </div>
                    )}
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="bg-white text-primary px-5 py-2 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                        View Details <ChevronRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-base text-primary truncate flex-1">{p.name}</h3>
                    <span className="text-primary font-black text-lg ml-2">₹{p.price?.toLocaleString()}</span>
                  </div>
                  <div className="flex gap-2 mb-3">
                    <span className="text-[10px] bg-secondary/60 text-primary/70 font-bold px-2 py-0.5 rounded uppercase">{p.brand}</span>
                    <span className="text-[10px] text-slate-400">{p.category}</span>
                  </div>
                  <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed mb-4">{p.description}</p>
                  <Link
                    to={`/products/${p._id}`}
                    className="w-full py-3 bg-secondary/30 text-primary font-bold rounded-xl text-sm hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2"
                  >
                    View Details <ChevronRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <Search size={48} className="mx-auto text-slate-200 mb-4" />
            <h3 className="text-xl text-slate-400">No products found for "{search}"</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
