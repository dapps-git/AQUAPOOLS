import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Layers, 
  Tag, 
  LogOut, 
  ExternalLink 
} from 'lucide-react';

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin/dashboard' },
    { name: 'Products', icon: <ShoppingBag size={20} />, path: '/admin/products' },
    { name: 'Categories', icon: <Layers size={20} />, path: '/admin/categories' },
    { name: 'Brands', icon: <Tag size={20} />, path: '/admin/brands' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/admin/login');
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#032a54] text-white flex flex-col fixed h-full shadow-2xl z-50">
        <div className="p-8 border-b border-white/5 flex flex-col items-center">
          <img src="/aq.png" alt="AquaPools" className="h-20 w-auto mb-2 object-contain" />
          <p className="text-[10px] text-[#d7e4f3]/50 uppercase tracking-[0.2em] font-bold">Management Suite</p>
        </div>

        <nav className="flex-grow px-4 py-8 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-6 py-4 transition-all duration-300 ${
                location.pathname === item.path 
                ? 'bg-[#d7e4f3] text-[#032a54] font-bold' 
                : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.icon}
              <span className="text-xs uppercase tracking-widest font-bold">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-8 border-t border-white/5 space-y-4">
          <Link to="/" className="flex items-center gap-3 px-4 py-2 text-white/40 hover:text-white transition-colors text-[9px] font-bold uppercase tracking-widest">
            <ExternalLink size={14} />
            <span>View Website</span>
          </Link>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-4 text-white/60 hover:text-white hover:bg-red-500/10 transition-all text-[9px] font-bold uppercase tracking-widest border border-white/5"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow ml-64 p-12">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
