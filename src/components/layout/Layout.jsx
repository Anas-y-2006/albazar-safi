import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import BottomNav from './BottomNav.jsx';

// Storefront shell. Child routes render in <Outlet /> so pages don't
// re-mount header/footer on each navigation. The `pb-20 md:pb-0` on <main>
// keeps the fixed mobile BottomNav from covering page content.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-cream-100 text-brand-950">
      <Navbar />
      <main className="flex-1 pb-20 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}
