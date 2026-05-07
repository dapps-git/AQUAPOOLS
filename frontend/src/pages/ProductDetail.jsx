import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, Package, ShoppingCart, Phone, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import API from '../api';

const WHATSAPP_NUMBER = '919747900014'; // Change this to your WhatsApp number

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data);

        // Fetch related products from same category
        const allRes = await API.get('/products');
        const related = allRes.data.filter(
          p => p.category === data.category && p._id !== data._id
        ).slice(0, 4);
        setRelatedProducts(related);
      } catch (err) {
        console.error('Error fetching product', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const handleWhatsAppOrder = () => {
    if (!product) return;
    const message = `Hello AquaPools! 👋\n\nI would like to know more about this product:\n\n📦 *Product:* ${product.name}\n🏷️ *Category:* ${product.category}\n🔖 *Brand:* ${product.brand}\n💰 *Price:* ₹${product.price?.toLocaleString()}\n🆔 *Product ID:* ${product._id}\n\nPlease share more details. Thank you!`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const nextImage = () => {
    if (product?.images?.length > 0) {
      setCurrentImage((prev) => (prev + 1) % product.images.length);
    }
  };

  const prevImage = () => {
    if (product?.images?.length > 0) {
      setCurrentImage((prev) => (prev - 1 + product.images.length) % product.images.length);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-20 bg-transparent">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 animate-pulse">
            <div className="lg:w-1/2 h-[500px] bg-white/50"></div>
            <div className="lg:w-1/2 space-y-4">
              <div className="h-8 bg-slate-100 rounded-xl w-1/3"></div>
              <div className="h-12 bg-slate-100 rounded-xl w-3/4"></div>
              <div className="h-6 bg-slate-100 rounded-xl w-1/2"></div>
              <div className="h-32 bg-slate-100 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-24 pb-20 bg-transparent flex items-center justify-center">
        <div className="text-center">
          <Package size={64} className="mx-auto text-slate-200 mb-4" />
          <h2 className="text-2xl font-bold text-slate-400 mb-4">Product Not Found</h2>
          <Link to="/products" className="text-accent font-bold">← Back to Products</Link>
        </div>
      </div>
    );
  }

  const images = product.images && product.images.length > 0 ? product.images : [];

  return (
    <div className="min-h-screen pt-24 pb-12 bg-transparent overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="py-2">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-primary/40 hover:text-primary transition-colors group"
          >
            <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
            Back to Collection
          </Link>
        </div>

        {/* Product Main */}
        <div className="flex flex-col lg:flex-row gap-10 items-start mt-2">

          {/* Image Gallery - Compact */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:w-1/2 w-full"
          >
            <div className="relative overflow-hidden bg-white/60 aspect-[4/3] shadow-sm border border-primary/10 rounded-xl">
              {images.length > 0 ? (
                <>
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentImage}
                      src={images[currentImage]}
                      alt={product.name}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>

                  {/* Nav Arrows - Mini */}
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-white/60 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <ChevronLeft size={14} className="text-primary" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-white/60 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <ChevronRight size={14} className="text-primary" />
                      </button>
                    </>
                  )}
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-200">
                  <Package size={40} />
                </div>
              )}
            </div>

            {/* Mini Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 mt-4">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`w-20 h-20 overflow-hidden border-2 rounded-lg transition-all ${i === currentImage ? 'border-primary shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info - Compact */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:w-1/2 w-full flex flex-col bg-white/60 backdrop-blur-md rounded-[2rem] p-8 md:p-12 shadow-2xl border border-white/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[10px] bg-primary/10 text-primary font-bold px-2 py-1 rounded-md uppercase tracking-widest">{product.brand}</span>
              <span className="text-[10px] bg-secondary/50 text-primary font-bold px-2 py-1 rounded-md uppercase tracking-widest">{product.category}</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-primary mb-4 leading-tight">{product.name}</h1>

            <div className="mb-6 flex items-baseline">
              <span className="text-4xl md:text-5xl font-black text-primary">₹{product.price?.toLocaleString()}</span>
              <span className="text-[11px] text-slate-500 ml-3 uppercase tracking-widest font-bold">Net Price</span>
            </div>

            <div className="border-t border-primary/10 pt-6 mb-8">
              <h3 className="text-[11px] font-bold text-primary/50 mb-3 uppercase tracking-[0.2em]">Description</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">{product.description}</p>
            </div>

            {/* Compact Specs Grid */}
            <div className="bg-white/50 p-6 rounded-2xl mb-8 grid grid-cols-3 gap-6 border border-primary/10 shadow-sm">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mb-1.5">Model ID</p>
                <p className="font-mono text-primary/70 text-sm truncate">{product._id.substring(0, 8)}...</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mb-1.5">Manufacturer</p>
                <p className="font-bold text-primary text-base truncate">{product.brand}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mb-1.5">Status</p>
                <p className="font-bold text-green-600 text-base flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> Available
                </p>
              </div>
            </div>
            
            <div className="flex gap-2 mb-8 w-full">
              <button
                onClick={handleWhatsAppOrder}
                className="flex-1 min-w-0 bg-white border border-primary text-primary py-2.5 px-3 font-semibold text-[9px] uppercase tracking-[0.15em] flex items-center justify-center gap-1.5 hover:bg-primary hover:text-white transition-all rounded-md whitespace-nowrap"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Inquiry
              </button>

              <a
                href="tel:+919747900014"
                className="flex-1 min-w-0 bg-primary text-white py-2.5 px-3 font-semibold text-[9px] uppercase tracking-[0.15em] flex items-center justify-center gap-1.5 hover:bg-primary/90 transition-all rounded-md whitespace-nowrap"
              >
                <Phone size={14} className="shrink-0" />
                Call Expert
              </a>
            </div>

            {/* Minimal Badges */}
            <div className="flex gap-4 text-primary/30">
              <div className="flex items-center gap-1.5">
                <Shield size={12} />
                <span className="text-[8px] font-bold uppercase tracking-widest">Certified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck size={12} />
                <span className="text-[8px] font-bold uppercase tracking-widest">Service</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
