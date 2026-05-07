import { useState, useEffect } from 'react';
import API from '../api';
import { Plus, Trash2, Layers, Loader2 } from 'lucide-react';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [newName, setNewName] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await API.get('/categories');
      setCategories(data);
    } catch (err) {
      console.error('Error fetching categories', err);
    } finally {
      setFetching(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setLoading(true);
    try {
      await API.post('/categories', { name: newName });
      setNewName('');
      fetchCategories();
    } catch (err) {
      console.error('Error adding category', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      await API.delete(`/categories/${id}`);
      fetchCategories();
    } catch (err) {
      console.error('Error deleting category', err);
    }
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-4xl font-black text-[#032a54] tracking-tight uppercase">Category Registry</h1>
        <p className="text-gray-500 mt-2 font-medium">Define your precision appliance classifications.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Create Form */}
        <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100 space-y-6">
          <label className="text-[10px] font-black uppercase tracking-widest text-[#032a54]/40 ml-1">Create New</label>
          <form onSubmit={handleAdd} className="space-y-4">
            <input 
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full px-6 py-4 bg-[#f8fafc] border border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#032a54]/20 focus:ring-4 focus:ring-[#032a54]/5 transition-all text-xs font-bold uppercase tracking-widest"
              placeholder="e.g. CHIMNEYS"
              required
            />
            <button 
              disabled={loading}
              className="w-full bg-[#032a54] text-white py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:shadow-xl transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={16} /> : <><Plus size={16} /> Add Category</>}
            </button>
          </form>
        </div>

        {/* List View */}
        <div className="md:col-span-2 bg-white rounded-[2.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
            <div className="flex items-center gap-3 text-[#032a54]">
              <Layers size={18} />
              <span className="text-[10px] font-black uppercase tracking-widest">Active Classifications ({categories.length})</span>
            </div>
          </div>
          <div className="p-10">
            {fetching ? (
              <div className="py-10 text-center"><Loader2 className="animate-spin mx-auto text-[#032a54]" /></div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {categories.map((cat) => (
                  <div key={cat._id} className="flex justify-between items-center p-6 bg-gray-50 rounded-2xl group hover:bg-[#d7e4f3]/30 transition-all border border-transparent hover:border-[#032a54]/10">
                    <span className="font-black text-[#032a54] uppercase tracking-tight text-sm">{cat.name}</span>
                    <button 
                      onClick={() => handleDelete(cat._id)}
                      className="text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
                {categories.length === 0 && <p className="text-gray-400 text-xs uppercase tracking-widest font-bold col-span-2 text-center py-10">No categories registered.</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCategories;
