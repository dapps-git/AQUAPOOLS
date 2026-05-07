import { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Droplets, ShieldCheck, Zap, PenTool as Tool, ArrowRight, Phone, Star, Mail, MapPin, Send, Settings, RefreshCw, Package, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import API from '../api';

const AnimatedNumber = ({ value }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    if (value.includes('K')) {
      return (latest / 1000).toFixed(0) + 'K+';
    }
    return Math.round(latest) + (value.includes('+') ? '+' : '');
  });

  useEffect(() => {
    const numericValue = parseInt(value.replace(/[^0-9]/g, '')) * (value.includes('K') ? 1000 : 1);
    const animation = animate(count, numericValue, { duration: 2, ease: "easeOut" });
    return animation.stop;
  }, [value, count]);

  return <motion.span>{rounded}</motion.span>;
};

const Home = () => {
  const [bestProducts, setBestProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    const fetchBestProducts = async () => {
      try {
        const { data } = await API.get('/products');
        // Show best sellers or first 4 products
        const best = data.filter(p =>
          p.badge === 'Best Seller' || p.badge === 'BEST SELLER'
        );
        setBestProducts(best.length > 0 ? best.slice(0, 4) : data.slice(0, 4));
      } catch (err) {
        console.error('Error fetching products', err);
      } finally {
        setLoadingProducts(false);
      }
    };
    fetchBestProducts();
  }, []);

  const features = [
    { icon: <Droplets className="w-7 h-7" />, title: "Advanced Filtration", desc: "Multi-stage processing for crystal clear water quality in every drop." },
    { icon: <ShieldCheck className="w-7 h-7" />, title: "UV Purification", desc: "Eliminating 99.9% of bacteria and viruses with cutting-edge technology." },
    { icon: <Zap className="w-7 h-7" />, title: "Eco-friendly Systems", desc: "Energy efficient designs with zero water waste options for sustainability." },
    { icon: <Tool className="w-7 h-7" />, title: "Maintenance Support", desc: "24/7 expert service and maintenance for all our installations." },
  ];

  const services = [
    { icon: <Droplets className="w-7 h-7" />, title: "Water Quality Testing", desc: "Professional chemical and biological analysis of your water source.", image: "https://images.unsplash.com/photo-1617155093730-a8bf47be792d?auto=format&fit=crop&q=80&w=600" },
    { icon: <Settings className="w-7 h-7" />, title: "Custom Plant Setup", desc: "Design and installation of RO/UV plants for residential and commercial use.", image: "https://images.unsplash.com/photo-1594336236290-c7635a7078f5?auto=format&fit=crop&q=80&w=600" },
    { icon: <Tool className="w-7 h-7" />, title: "Annual Maintenance", desc: "Reliable AMC plans to keep your purifiers running at peak efficiency.", image: "https://images.unsplash.com/photo-1585832770485-e68a5dbfad32?auto=format&fit=crop&q=80&w=600" },
    { icon: <RefreshCw className="w-7 h-7" />, title: "Filter Replacement", desc: "Genuine spare parts and filter membranes replacement service.", image: "https://images.unsplash.com/photo-1613214140508-3079611e967a?auto=format&fit=crop&q=80&w=600" },
    { icon: <ShieldCheck className="w-7 h-7" />, title: "Water Softening", desc: "Advanced solutions for hard water treatment and scaling issues.", image: "https://images.unsplash.com/photo-1548936715-d988d4c2dd3b?auto=format&fit=crop&q=80&w=600" },
    { icon: <Zap className="w-7 h-7" />, title: "Technical Support", desc: "On-site troubleshooting and repair within 24-48 hours.", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600" },
  ];

  const bubbles = Array.from({ length: 20 }, (_, i) => i);

  return (
    <div className="overflow-hidden">

      {/* ═══════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient">
        <div className="bubble-container">
          {bubbles.map(i => <div key={i} className="bubble" />)}
        </div>
        <div className="absolute inset-0 z-[2] pointer-events-none">
          <div className="water-wave opacity-60"></div>
          <div className="water-wave opacity-40 animation-delay-2000"></div>
          <div className="water-wave opacity-20 animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center pt-24 md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >


            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-black text-white mb-6 leading-[1.1] md:leading-[1.05] tracking-tight">
              Pure Water,<br />
              <span className="bg-gradient-to-r from-aqua-light via-sky-300 to-aqua-light bg-clip-text text-transparent">
                Better Life
              </span>
            </h1>

            <p className="text-sm md:text-lg text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed font-light px-4">
              Innovative water treatment solutions for a healthier tomorrow.
              Premium quality filters and purifiers for your home and business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-6">
              <Link
                to="/products"
                className="w-full sm:w-auto group bg-white text-primary px-8 py-3.5 sm:px-10 sm:py-4 rounded-full font-bold text-sm sm:text-base hover:shadow-[0_10px_40px_rgba(3,42,84,0.3)] transition-all duration-300 active:scale-95 flex items-center justify-center gap-3"
              >
                Explore Products
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#contact"
                className="w-full sm:w-auto glass-card text-white px-8 py-3.5 sm:px-10 sm:py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-white/15 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <Phone size={16} />
                Contact Us
              </a>
            </div>
          </motion.div>

          {/* Trust Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 md:mt-24 flex flex-wrap justify-center gap-6 md:gap-16"
          >
            {[
              { value: "15+", label: "Years Experience" },
              { value: "10K+", label: "Happy Customers" },
              { value: "6", label: "Branches" },
            ].map((stat, i) => (
              <div key={i} className="text-center min-w-[120px]">
                <div className="text-xl md:text-3xl font-black text-white">
                  <AnimatedNumber value={stat.value} />
                </div>
                <div className="text-[9px] md:text-[11px] text-white/40 uppercase tracking-widest mt-1 font-medium">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1.5">
            <div className="w-1 h-2 bg-white/40 rounded-full"></div>
          </div>
        </motion.div>
      </section>


      {/* ═══════════════════════════════════
          FEATURES SECTION
      ═══════════════════════════════════ */}
      <section className="py-24 bg-white/40 backdrop-blur-sm relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent mb-3 block">Why Choose Us</span>
            <h2 className="text-3xl md:text-5xl mb-4">Our Core Features</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-accent to-aqua-light mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass-card-light p-8 text-center group hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-accent/10 to-secondary rounded-2xl flex items-center justify-center text-accent mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                  {f.icon}
                </div>
                <h3 className="text-lg mb-2 font-bold">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════
          BEST PRODUCTS SECTION
      ═══════════════════════════════════ */}
      <section className="py-24 bg-secondary/10 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent mb-3 block">Top Picks</span>
              <h2 className="text-3xl md:text-5xl mb-3">Best Sellers</h2>
              <p className="text-slate-500">Our most popular water purification systems, trusted by thousands.</p>
            </motion.div>
            <Link to="/products" className="group bg-primary text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:shadow-lg transition-all text-sm uppercase tracking-wider shrink-0">
              View All Products <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {loadingProducts ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(n => (
                <div key={n} className="animate-pulse bg-white h-96 shadow-sm"></div>
              ))}
            </div>
          ) : bestProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestProducts.map((p, i) => (
                <motion.div
                  key={p._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-white overflow-hidden border border-primary/5 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-56 overflow-hidden bg-slate-50">
                    {p.images && p.images[0] ? (
                      <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-200"><Package size={48} /></div>
                    )}
                    {p.badge && p.badge !== 'None' && p.badge !== 'NO BADGE' && (
                      <div className="absolute top-3 left-3 bg-accent text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                        {p.badge}
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-base text-primary truncate mb-1">{p.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] bg-secondary/60 text-primary/70 font-bold px-2 py-0.5 rounded uppercase">{p.brand}</span>
                      <span className="text-[10px] text-slate-400">{p.category}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-primary font-black text-xl">₹{p.price?.toLocaleString()}</span>
                      <Link
                        to={`/products/${p._id}`}
                        className="flex items-center gap-1 text-accent text-xs font-bold hover:gap-2 transition-all"
                      >
                        Details <ChevronRight size={14} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-slate-400">
              <Package size={48} className="mx-auto mb-4 text-slate-200" />
              <p>Products coming soon!</p>
            </div>
          )}
        </div>
      </section>


      {/* ═══════════════════════════════════
          ABOUT SECTION
      ═══════════════════════════════════ */}
      <section id="about" className="py-24 bg-white/40 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent mb-3 block">About Us</span>
              <h2 className="text-3xl md:text-5xl mb-6">About AquaPools</h2>
              <p className="text-slate-500 text-base mb-5 leading-relaxed">
                Founded with a mission to provide clean and safe drinking water to every household, AquaPools has grown to become Kerala's most trusted name in water treatment.
              </p>
              <p className="text-slate-500 text-base mb-8 leading-relaxed">
                With over a decade of experience and 6 branches across the state, we specialize in high-quality RO, UV, and industrial water purification systems.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 bg-secondary/30 rounded-2xl text-center">
                  <h3 className="text-3xl font-black text-primary">10K+</h3>
                  <p className="text-xs text-primary/50 font-bold uppercase tracking-wider mt-1">Happy Customers</p>
                </div>
                <div className="p-5 bg-secondary/30 rounded-2xl text-center">
                  <h3 className="text-3xl font-black text-primary">6</h3>
                  <p className="text-xs text-primary/50 font-bold uppercase tracking-wider mt-1">Branches</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 h-[400px]">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
                  alt="AquaPools team"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>




      {/* ═══════════════════════════════════
          TESTIMONIAL SECTION
      ═══════════════════════════════════ */}
      <section className="py-24 hero-gradient relative overflow-hidden">
        <div className="bubble-container" style={{ opacity: 0.25 }}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <div key={i} className="bubble" />)}
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center gap-1 mb-6">
              {[1, 2, 3, 4, 5].map(n => (
                <Star key={n} size={18} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <h2 className="text-white text-3xl md:text-5xl mb-12">Trusted by Thousands</h2>
            <div className="max-w-3xl mx-auto glass-card p-10 md:p-14">
              <p className="italic text-lg md:text-xl text-white/80 leading-relaxed mb-8">
                "The water quality in our house improved significantly after installing the AquaPools RO system. Their service team is professional and prompt. Highly recommended!"
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-aqua-dark flex items-center justify-center text-white font-bold text-lg">R</div>
                <div className="text-left">
                  <div className="font-bold text-white text-sm">Ramesh Kumar</div>
                  <div className="text-white/40 text-xs">Palakkad, Kerala</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>


      {/* ═══════════════════════════════════
          CONTACT SECTION
      ═══════════════════════════════════ */}
      <section id="contact" className="py-24 bg-white/40 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent mb-3 block">Reach Out</span>
            <h2 className="text-3xl md:text-5xl mb-4">Get in Touch</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Have questions about our products or need a service quote? We're here to help!</p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/3 space-y-6"
            >
              {[
                { icon: <Phone className="text-accent" size={20} />, title: "Call Us", value: "+91 9747900014", href: "tel:+919747900014" },
                { icon: <Mail className="text-accent" size={20} />, title: "Email Us", value: "info@aquapools.com", href: "mailto:info@aquapools.com" },
                { icon: <MapPin className="text-accent" size={20} />, title: "Visit Us", value: "Guruvayoor Road, Koottanad, Palakkad", href: "#" },
              ].map((item, i) => (
                <a key={i} href={item.href} className="flex gap-4 p-5 rounded-2xl bg-secondary/20 hover:bg-secondary/40 transition-colors group">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm group-hover:shadow-md transition-shadow">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.value}</p>
                  </div>
                </a>
              ))}
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-2/3"
            >
              <form className="bg-secondary/15 p-8 md:p-12 rounded-3xl space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <input type="text" placeholder="Your Name" className="w-full px-5 py-4 rounded-xl border-none bg-white outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm" />
                  <input type="email" placeholder="Your Email" className="w-full px-5 py-4 rounded-xl border-none bg-white outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm" />
                </div>
                <input type="text" placeholder="Subject" className="w-full px-5 py-4 rounded-xl border-none bg-white outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm" />
                <textarea placeholder="Your Message" className="w-full px-5 py-4 rounded-xl border-none bg-white outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm min-h-[160px] resize-none"></textarea>
                <button className="bg-primary text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:shadow-xl active:scale-95 transition-all text-sm">
                  Send Message <Send size={16} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default Home;
