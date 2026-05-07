import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';
import { ArrowLeft, Upload, Loader2, X } from 'lucide-react';

const AdminAddProduct = () => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    brand: '',
    badge: 'None',
    price: '',
    description: ''
  });
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([null, null, null]);
  const [previews, setPreviews] = useState([null, null, null]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, brandRes] = await Promise.all([
          API.get('/categories'),
          API.get('/brands')
        ]);
        setCategories(catRes.data);
        setBrands(brandRes.data);
      } catch (err) {
        console.error('Error fetching categories/brands', err);
      }
    };
    fetchData();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const newFiles = [...selectedFiles];
      newFiles[index] = file;
      setSelectedFiles(newFiles);

      const newPreviews = [...previews];
      newPreviews[index] = URL.createObjectURL(file);
      setPreviews(newPreviews);
    }
  };

  const removeFile = (index) => {
    const newFiles = [...selectedFiles];
    newFiles[index] = null;
    setSelectedFiles(newFiles);

    const newPreviews = [...previews];
    newPreviews[index] = null;
    setPreviews(newPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    
    selectedFiles.forEach(file => {
      if (file) data.append('images', file);
    });

    try {
      await API.post('/products', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate('/admin/products');
    } catch (err) {
      console.error('Error creating product', err);
      const msg = err.response?.data?.message || 'Failed to register appliance.';
      alert(`Error: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <Link 
        to="/admin/products" 
        className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#032a54]/40 hover:text-[#032a54] transition-colors"
      >
        <ArrowLeft size={14} /> Back to Inventory
      </Link>

      <div>
        <h1 className="text-4xl font-black text-[#032a54] tracking-tight uppercase">Add New Appliance</h1>
        <p className="text-gray-500 mt-2 font-medium">Add a precision product to the SR collection.</p>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden">
        <form onSubmit={handleSubmit} className="p-12 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-[#032a54]/40 ml-1">Appliance Name</label>
              <input 
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-6 py-4 bg-[#f8fafc] border border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#032a54]/20 focus:ring-4 focus:ring-[#032a54]/5 transition-all text-xs font-bold uppercase tracking-widest"
                placeholder="e.g. AERO SILENT 900"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-[#032a54]/40 ml-1">Category</label>
              <select 
                name="category"
                required
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-6 py-4 bg-[#f8fafc] border border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#032a54]/20 focus:ring-4 focus:ring-[#032a54]/5 transition-all text-xs font-bold uppercase tracking-widest appearance-none"
              >
                <option value="">SELECT CATEGORY</option>
                {categories.map(cat => (
                  <option key={cat._id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-[#032a54]/40 ml-1">Brand Series</label>
              <select 
                name="brand"
                required
                value={formData.brand}
                onChange={handleInputChange}
                className="w-full px-6 py-4 bg-[#f8fafc] border border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#032a54]/20 focus:ring-4 focus:ring-[#032a54]/5 transition-all text-xs font-bold uppercase tracking-widest appearance-none"
              >
                <option value="">SELECT BRAND</option>
                {brands.map(brand => (
                  <option key={brand._id} value={brand.name}>{brand.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-[#032a54]/40 ml-1">Visual Badge</label>
              <select 
                name="badge"
                value={formData.badge}
                onChange={handleInputChange}
                className="w-full px-6 py-4 bg-[#f8fafc] border border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#032a54]/20 focus:ring-4 focus:ring-[#032a54]/5 transition-all text-xs font-bold uppercase tracking-widest appearance-none"
              >
                <option value="None">NO BADGE</option>
                <option value="NEW ARRIVAL">NEW ARRIVAL</option>
                <option value="BEST SELLER">BEST SELLER</option>
                <option value="TRENDING">TRENDING</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#032a54]/40 ml-1">Price</label>
            <input 
              name="price"
              type="number"
              required
              value={formData.price}
              onChange={handleInputChange}
              className="w-full px-6 py-4 bg-[#f8fafc] border border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#032a54]/20 focus:ring-4 focus:ring-[#032a54]/5 transition-all text-xs font-bold uppercase tracking-widest"
              placeholder="e.g. 15000"
            />
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#032a54]/40 ml-1">Technical Description</label>
            <textarea 
              name="description"
              required
              value={formData.description}
              onChange={handleInputChange}
              className="w-full px-6 py-4 bg-[#f8fafc] border border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#032a54]/20 focus:ring-4 focus:ring-[#032a54]/5 transition-all text-xs font-medium min-h-[150px] resize-none"
              placeholder="Engineered for excellence..."
            ></textarea>
          </div>

          <div className="space-y-5">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#032a54]/40 ml-1">Product Media (Up to 3 Images)</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-2">
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-tighter">
                    {i === 0 ? 'Main Image *' : `Image ${i + 1} (Optional)`}
                  </span>
                  <div className="relative group">
                    {previews[i] ? (
                      <div className="relative aspect-video rounded-2xl overflow-hidden border-2 border-[#032a54]/10 shadow-sm">
                        <img src={previews[i]} alt="preview" className="w-full h-full object-cover" />
                        <button 
                          type="button"
                          onClick={() => removeFile(i)}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 shadow-lg active:scale-90 transition-transform"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center aspect-video rounded-2xl border-2 border-dashed border-gray-100 bg-[#f8fafc] hover:bg-white hover:border-[#032a54]/20 transition-all cursor-pointer group-hover:shadow-lg">
                        <Upload size={24} className="text-gray-300 group-hover:text-[#032a54] transition-colors" />
                        <span className="text-[10px] font-black text-gray-300 group-hover:text-[#032a54] uppercase tracking-widest mt-2">Choose File</span>
                        <input 
                          type="file" 
                          className="hidden" 
                          onChange={(e) => handleFileChange(i, e)}
                          accept="image/*"
                        />
                      </label>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-[#032a54] text-white py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] hover:shadow-[0_20px_40px_rgba(3,42,84,0.2)] transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Register Appliance'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminAddProduct;
