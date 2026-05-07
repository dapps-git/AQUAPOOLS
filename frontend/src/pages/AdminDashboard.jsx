import { useState, useEffect } from 'react';
import API from '../api';
import { Plus, Trash2, Edit, Upload, X, Package, Tag, Info, DollarSign, Layout, BadgeCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    brand: '',
    badge: 'None'
  });
  const [selectedFiles, setSelectedFiles] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await API.get('/products');
      setProducts(data);
    } catch (err) {
      console.error('Error fetching products', err);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setSelectedFiles([...selectedFiles, ...Array.from(e.target.files)]);
  };

  const removeFile = (index) => {
    setSelectedFiles(selectedFiles.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    selectedFiles.forEach(file => data.append('images', file));

    try {
      await API.post('/products', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setShowAddModal(false);
      setFormData({ name: '', price: '', description: '', category: '', brand: '', badge: 'None' });
      setSelectedFiles([]);
      fetchProducts();
    } catch (err) {
      console.error('Error creating product', err);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error('Error deleting product', err);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-secondary/10 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-primary">Product Inventory</h1>
            <p className="text-gray-500">Manage your water treatment products</p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-primary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:shadow-xl transition-all active:scale-95"
          >
            <Plus size={20} /> Add Product
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <motion.div 
              layout
              key={product._id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-primary/5 hover:shadow-md transition-all group"
            >
              <div className="relative h-48 overflow-hidden bg-gray-100">
                {product.images && product.images[0] ? (
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <Package size={48} />
                  </div>
                )}
                {product.badge !== 'None' && (
                  <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg">
                    {product.badge}
                  </div>
                )}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => deleteProduct(product._id)} className="p-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors shadow-lg">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-primary truncate flex-1">{product.name}</h3>
                  <span className="text-primary font-black text-xl ml-2">₹{product.price}</span>
                </div>
                <div className="flex gap-2 mb-4">
                  <span className="text-[10px] bg-secondary/50 text-primary font-bold px-2 py-0.5 rounded-md">{product.category}</span>
                  <span className="text-[10px] bg-primary/5 text-primary/60 font-bold px-2 py-0.5 rounded-md">{product.brand}</span>
                </div>
                <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed">{product.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="text-center py-20 bg-white rounded-[3rem] shadow-sm">
            <Package size={64} className="mx-auto text-gray-200 mb-4" />
            <p className="text-gray-400">No products found. Start by adding one!</p>
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-primary/40 backdrop-blur-md"
            ></motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl"
            >
              <div className="p-8 md:p-12">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-3xl font-bold text-primary">New Product</h2>
                  <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-primary/40">Product Name</label>
                      <div className="relative">
                        <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30" size={18} />
                        <input name="name" required value={formData.name} onChange={handleInputChange} className="w-full pl-12 pr-4 py-3 bg-primary/5 rounded-2xl outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="e.g. RO Purifier X1" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-primary/40">Price (INR)</label>
                      <div className="relative">
                        <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30" size={18} />
                        <input name="price" type="number" required value={formData.price} onChange={handleInputChange} className="w-full pl-12 pr-4 py-3 bg-primary/5 rounded-2xl outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="e.g. 15000" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-primary/40">Category</label>
                      <div className="relative">
                        <Layout className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30" size={18} />
                        <input name="category" required value={formData.category} onChange={handleInputChange} className="w-full pl-12 pr-4 py-3 bg-primary/5 rounded-2xl outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="RO / UV / Softener" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-primary/40">Brand</label>
                      <div className="relative">
                        <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30" size={18} />
                        <input name="brand" required value={formData.brand} onChange={handleInputChange} className="w-full pl-12 pr-4 py-3 bg-primary/5 rounded-2xl outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="Kent / Pureit / Aqua" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-primary/40">Badge</label>
                      <div className="relative">
                        <BadgeCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30" size={18} />
                        <select name="badge" value={formData.badge} onChange={handleInputChange} className="w-full pl-12 pr-4 py-3 bg-primary/5 rounded-2xl outline-none focus:ring-2 focus:ring-primary transition-all appearance-none">
                          <option value="None">No Badge</option>
                          <option value="Best Seller">Best Seller</option>
                          <option value="New Arrival">New Arrival</option>
                          <option value="Trending">Trending</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-primary/40">Description</label>
                    <div className="relative">
                      <Info className="absolute left-4 top-4 text-primary/30" size={18} />
                      <textarea name="description" required value={formData.description} onChange={handleInputChange} className="w-full pl-12 pr-4 py-3 bg-primary/5 rounded-2xl outline-none focus:ring-2 focus:ring-primary transition-all min-h-[100px]" placeholder="Product features and specifications..."></textarea>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-primary/40">Product Images</label>
                    <div className="flex flex-wrap gap-4">
                      {selectedFiles.map((file, i) => (
                        <div key={i} className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-primary/10">
                          <img src={URL.createObjectURL(file)} alt="preview" className="w-full h-full object-cover" />
                          <button onClick={() => removeFile(i)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 shadow-md">
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                      <label className="w-24 h-24 rounded-2xl border-2 border-dashed border-primary/20 flex flex-col items-center justify-center text-primary/40 hover:bg-primary/5 transition-all cursor-pointer">
                        <Upload size={24} />
                        <span className="text-[10px] font-bold mt-1">Upload</span>
                        <input type="file" multiple onChange={handleFileChange} className="hidden" />
                      </label>
                    </div>
                  </div>

                  <button 
                    disabled={loading}
                    className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all active:scale-95 disabled:opacity-50"
                  >
                    {loading ? 'Creating Product...' : 'Save Product'}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
