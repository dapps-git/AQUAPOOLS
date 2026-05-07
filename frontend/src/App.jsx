import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import BranchDetail from './pages/BranchDetail';
import AdminLogin from './pages/AdminLogin';
import AdminInventory from './pages/AdminInventory';
import AdminAddProduct from './pages/AdminAddProduct';
import AdminCategories from './pages/AdminCategories';
import AdminBrands from './pages/AdminBrands';
import AdminLayout from './components/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';


function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const bubbles = Array.from({ length: 20 }, (_, i) => i);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Global Background Bubbles */}
      {!isAdminRoute && (
        <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-transparent">
          <div className="bubble-container" style={{ opacity: 0.4 }}>
            {bubbles.map(i => <div key={i} className="bubble" />)}
          </div>
        </div>
      )}
      {!isAdminRoute && <Navbar />}
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/branches" element={<BranchDetail />} />
          <Route path="/branches/:branchId" element={<BranchDetail />} />

          {/* Admin Auth */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AdminInventory />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/products"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AdminInventory />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/products/add"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AdminAddProduct />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/categories"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AdminCategories />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/brands"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AdminBrands />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
