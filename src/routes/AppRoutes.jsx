import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import ScrollToTop from '../components/ScrollToTop.jsx';
import Spinner from '../components/ui/Spinner.jsx';

// Route-level code splitting: each page is its own lazily-loaded chunk.
const Home = lazy(() => import('../pages/Home.jsx'));
const About = lazy(() => import('../pages/About.jsx'));
const Menu = lazy(() => import('../pages/Menu.jsx'));
const Gallery = lazy(() => import('../pages/Gallery.jsx'));
const Reservation = lazy(() => import('../pages/Reservation.jsx'));
const Contact = lazy(() => import('../pages/Contact.jsx'));
const Admin = lazy(() => import('../pages/Admin.jsx'));
const NotFound = lazy(() => import('../pages/NotFound.jsx'));

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Spinner />
    </div>
  );
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/reservation" element={<Reservation />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
