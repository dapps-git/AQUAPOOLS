import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, MapPin, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const branchData = [
  { id: "palakkad", name: "Palakkad (Main)", phone: "9747900014" },
  { id: "cherpulassery", name: "Cherpulassery", phone: "9207240947" },
  { id: "ottapalam", name: "Ottapalam", phone: "8089803387" },
  { id: "perinthalmanna", name: "Perinthalmanna", phone: "9847862171" },
  { id: "valancherry", name: "Valancherry", phone: "9747900041" },
  { id: "pattambi", name: "Pattambi", phone: "8606517947" },
  { id: "kozhikode", name: "Kozhikode", phone: "9747900014" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [branchOpen, setBranchOpen] = useState(false);
  const [mobileBranchOpen, setMobileBranchOpen] = useState(false);
  const location = useLocation();
  const branchRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsOpen(false);
    setBranchOpen(false);
    setMobileBranchOpen(false);
  }, [location.pathname]);

  // Close branch dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (branchRef.current && !branchRef.current.contains(e.target)) {
        setBranchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },

    { name: 'About', path: '/#about', isScroll: true },
    { name: 'Contact', path: '/#contact', isScroll: true },
  ];

  const isHome = location.pathname === '/';

  const getNavTextColor = (isActive) => {
    return isActive ? 'text-primary' : 'text-primary/60 hover:text-primary';
  };

  const getUnderlineColor = () => {
    return scrolled || !isHome ? 'bg-accent' : 'bg-white';
  };

  return (
    <nav
      className="fixed top-0 left-0 w-full z-[100] transition-all duration-500 h-20 bg-[#d7e4f3] shadow-lg shadow-primary/5"
    >
      <div className="container mx-auto px-6 flex justify-between items-center h-full">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img
            src="/aq.png"
            alt="AquaPools"
            className="h-18 w-auto transition-all duration-300 hover:scale-110 drop-shadow-md"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            link.isScroll && isHome ? (
              <a
                key={link.name}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(link.path.substring(1))?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 relative group ${getNavTextColor(false)}`}
              >
                {link.name}
                <span className={`absolute -bottom-1.5 left-0 h-0.5 rounded-full transition-all duration-300 w-0 group-hover:w-full ${getUnderlineColor()}`} />
              </a>
            ) : (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 relative group ${getNavTextColor(location.pathname === link.path)}`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1.5 left-0 h-0.5 rounded-full transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                    } ${getUnderlineColor()}`}
                />
              </Link>
            )
          ))}

          {/* Branches Dropdown */}
          <div className="relative" ref={branchRef}>
            <button
              onClick={() => setBranchOpen(!branchOpen)}
              className={`text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 flex items-center gap-1 ${getNavTextColor(false)}`}
            >
              Branches
              <ChevronDown size={14} className={`transition-transform duration-200 ${branchOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {branchOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full right-0 mt-3 w-72 bg-white/98 backdrop-blur-2xl rounded-2xl shadow-2xl shadow-primary/10 border border-primary/5 overflow-hidden"
                >
                  <div className="p-3 border-b border-primary/5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary/30 px-3">Our Branches</p>
                  </div>
                  <div className="max-h-80 overflow-y-auto py-1">
                    {branchData.map((branch) => (
                      <Link
                        key={branch.id}
                        to={`/branches/${branch.id}`}
                        onClick={() => setBranchOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-secondary/50 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                          <MapPin size={14} className="text-primary group-hover:text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-primary truncate">{branch.name}</p>
                          <p className="text-[10px] text-primary/40">{branch.phone}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="p-3 border-t border-primary/5">
                    <Link
                      to="/branches/palakkad"
                      onClick={() => setBranchOpen(false)}
                      className="block text-center text-[10px] font-bold uppercase tracking-widest text-accent hover:text-primary transition-colors"
                    >
                      View All Branches →
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 rounded-xl transition-colors ${scrolled || !isHome ? 'text-primary' : 'text-white'
            }`}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-white/98 backdrop-blur-2xl shadow-2xl shadow-primary/10 p-8 md:hidden flex flex-col gap-5 border-t border-primary/5"
          >
            {navLinks.map((link) => (
              link.isScroll && isHome ? (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen(false);
                    document.querySelector(link.path.substring(1))?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-lg font-bold uppercase tracking-widest text-slate-400 hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-bold uppercase tracking-widest transition-colors ${location.pathname === link.path ? 'text-primary' : 'text-slate-400 hover:text-primary'
                    }`}
                >
                  {link.name}
                </Link>
              )
            ))}

            {/* Mobile Branches Accordion */}
            <div>
              <button
                onClick={() => setMobileBranchOpen(!mobileBranchOpen)}
                className="text-lg font-bold uppercase tracking-widest text-slate-400 hover:text-primary transition-colors flex items-center gap-2 w-full"
              >
                Branches
                <ChevronDown size={18} className={`transition-transform duration-200 ${mobileBranchOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {mobileBranchOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mt-3 ml-4 space-y-2"
                  >
                    {branchData.map((branch) => (
                      <Link
                        key={branch.id}
                        to={`/branches/${branch.id}`}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 py-2 text-slate-500 hover:text-primary transition-colors"
                      >
                        <MapPin size={14} />
                        <span className="text-sm font-semibold">{branch.name}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
