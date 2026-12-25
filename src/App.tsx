import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import Navbar from '@/components/Navbar';
import { SiteFooter } from '@/components/SiteShell';
import ScrollToTop from '@/components/ScrollToTop';

const Index = lazy(() => import('./pages/Index'));
const About = lazy(() => import('./pages/About'));
const LogisticsHome = lazy(() => import('./pages/LogisticsHome'));
const EnterprisesHome = lazy(() => import('./pages/EnterprisesHome'));
const EnviroHome = lazy(() => import('./pages/EnviroHome'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PageLoader = () => (
  <div className="min-h-[70vh] flex items-center justify-center">
    <div
      className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent"
      aria-label="Loading page"
    />
  </div>
);

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/logistics" element={<LogisticsHome />} />
              <Route path="/enterprises" element={<EnterprisesHome />} />
              <Route path="/enviro" element={<EnviroHome />} />
              <Route path="/enviro-solutions" element={<Navigate to="/enviro" replace />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </div>
        <SiteFooter />
      </div>
    </BrowserRouter>
  </TooltipProvider>
);

export default App;
