import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

// Storefront shell. Child routes are rendered in <Outlet /> so pages don't
// need to re-mount the header/footer on each navigation.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-cream-100 text-brand-950">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
