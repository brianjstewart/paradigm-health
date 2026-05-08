import { Outlet, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import StickyNav from '../components/layout/StickyNav';
import Footer from '../components/layout/Footer';
import SchemaMarkup from '../components/seo/SchemaMarkup';

export default function RootLayout() {
  return (
    <HelmetProvider>
      <SchemaMarkup />
      <StickyNav />
      <main id="main-content" className="flex-1 pt-[68px]">
        <Outlet />
      </main>
      <Footer />
    </HelmetProvider>
  );
}
