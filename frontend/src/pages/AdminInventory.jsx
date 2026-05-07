import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { Plus, Trash2, Edit2, ChevronDown, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminInventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editProduct, setEditProduct] = useState(null);
  const [updating, setUpdating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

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

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this appliance?')) return;
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error('Error deleting product', err);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      await API.put(`/products/${editProduct._id}`, editProduct);
      setEditProduct(null);
      fetchProducts();
    } catch (err) {
      console.error('Error updating product', err);
      alert('Failed to update product');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-black text-[#032a54] tracking-tight uppercase">Showroom Inventory</h1>
          <p className="text-gray-500 mt-2 font-medium">Manage and refine your precision appliances collection.</p>
        </div>
        <button
          onClick={() => navigate('/admin/products/add')}
          className="bg-[#032a54] text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:shadow-[0_10px_20px_rgba(3,42,84,0.3)] transition-all active:scale-95 flex items-center gap-3"
        >
          <Plus size={18} /> Register Appliance
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden">
        <div className="p-10">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-[0.2em] text-[#032a54]/40 font-black border-b border-gray-50">
                <th className="pb-6 pl-4">Appliance</th>
                <th className="pb-6">Series & Brand</th>
                <th className="pb-6 text-center">Badge Status</th>
                <th className="pb-6 text-right pr-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((p) => (
                <tr key={p._id} className="group hover:bg-gray-50/50 transition-colors">
                  <td className="py-6 pl-4">
                    <div className="flex items-center gap-5">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#f8fafc] shadow-sm border border-gray-100 flex items-center justify-center">
                        {p.images && p.images[0] ? (
                          <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[10px] font-black text-gray-300">N/A</span>
                        )}
                      </div>
                      <div>
                        <h3 className="font-black text-[#032a54] uppercase tracking-tight text-sm">{p.name}</h3>
                        <p className="text-[10px] font-bold text-[#032a54]/40 uppercase tracking-widest mt-1">
                          {p.category} <span className="mx-1 opacity-50">₹{p.price}</span>
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-6">
                    <span className="font-black text-[#032a54] text-[10px] uppercase tracking-widest">{p.brand}</span>
                  </td>
                  <td className="py-6">
                    <div className="flex justify-center">
                      <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${p.badge === 'BEST SELLER' || p.badge === 'Best Seller' ? 'bg-orange-100 text-orange-600' :
                          p.badge === 'NEW ARRIVAL' || p.badge === 'New Arrival' ? 'bg-blue-100 text-[#032a54]' :
                            'bg-gray-100 text-gray-400'
                        }`}>
                        {p.badge || 'NO BADGE'}
                      </span>
                    </div>
                  </td>
                  <td className="py-6 text-right pr-4">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => setEditProduct(p)}
                        className="p-3 text-[#032a54]/40 hover:text-[#032a54] hover:bg-[#d7e4f3] rounded-xl transition-all"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => deleteProduct(p._id)}
                        className="p-3 text-red-200 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {products.length === 0 && !loading && (
            <div className="py-20 text-center space-y-4">
              <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">No appliances registered yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editProduct && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setEditProduct(null)}
              className="absolute inset-0 bg-[#032a54]/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden relative z-10 shadow-2xl"
            >
              <div className="p-10 space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-black text-[#032a54] uppercase tracking-tight">Update Appliance</h2>
                  <button onClick={() => setEditProduct(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleUpdate} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-gray-400">Name</label>
                    <input
                      value={editProduct.name}
                      onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })}
                      className="w-full px-6 py-4 bg-[#f8fafc] rounded-2xl outline-none focus:bg-white border border-transparent focus:border-[#032a54]/10 transition-all text-xs font-bold"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-gray-400">Price</label>
                      <input
                        type="number"
                        value={editProduct.price}
                        onChange={(e) => setEditProduct({ ...editProduct, price: e.target.value })}
                        className="w-full px-6 py-4 bg-[#f8fafc] rounded-2xl outline-none focus:bg-white border border-transparent focus:border-[#032a54]/10 transition-all text-xs font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-gray-400">Badge</label>
                      <select
                        value={editProduct.badge}
                        onChange={(e) => setEditProduct({ ...editProduct, badge: e.target.value })}
                        className="w-full px-6 py-4 bg-[#f8fafc] rounded-2xl outline-none focus:bg-white border border-transparent focus:border-[#032a54]/10 transition-all text-xs font-bold uppercase tracking-widest appearance-none"
                      >
                        <option value="None">NO BADGE</option>
                        <option value="NEW ARRIVAL">NEW ARRIVAL</option>
                        <option value="BEST SELLER">BEST SELLER</option>
                        <option value="TRENDING">TRENDING</option>
                      </select>
                    </div>
                  </div>
                  <button
                    disabled={updating}
                    className="w-full bg-[#032a54] text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:shadow-xl transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {updating ? <Loader2 className="animate-spin" size={16} /> : 'Save Changes'}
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

export default AdminInventory;
