import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import AdminLayout from './components/layout/AdminLayout.jsx';
import RequireAdmin from './components/layout/RequireAdmin.jsx';
import Home from './pages/Home.jsx';
import Auth from './pages/Auth.jsx';
import Admin from './pages/Admin.jsx';
import ProductList from './pages/ProductList.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      {/* Customer-facing routes share the storefront Layout (Navbar + Footer). */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Admin lives under its own shell so it can diverge from the storefront. */}
      <Route
        path="/admin"
        element={
          <RequireAdmin>
            <AdminLayout />
          </RequireAdmin>
        }
      >
        <Route index element={<Admin />} />
      </Route>
    </Routes>
  );
}
