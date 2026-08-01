import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EstimateModal } from './components/EstimateModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';

// Scroll to top helper
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  const [isEstimateOpen, setIsEstimateOpen] = useState(false);

  const handleOpenEstimate = () => setIsEstimateOpen(true);
  const handleCloseEstimate = () => setIsEstimateOpen(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] font-body selection:bg-[#FED65B] selection:text-[#0F172A]">
        {/* Navigation Bar */}
        <Navbar onOpenEstimate={handleOpenEstimate} />

        {/* Main Route Views */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenEstimate={handleOpenEstimate} />} />
            <Route path="/services" element={<ServicesPage onOpenEstimate={handleOpenEstimate} />} />
            <Route path="/about" element={<AboutPage onOpenEstimate={handleOpenEstimate} />} />
            <Route path="/contact" element={<ContactPage onOpenEstimate={handleOpenEstimate} />} />
            <Route path="/portfolio" element={<GalleryPage onOpenEstimate={handleOpenEstimate} />} />
            <Route path="*" element={<HomePage onOpenEstimate={handleOpenEstimate} />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer onOpenEstimate={handleOpenEstimate} />

        {/* Free Instant Estimate Modal */}
        <EstimateModal isOpen={isEstimateOpen} onClose={handleCloseEstimate} />
      </div>
    </BrowserRouter>
  );
}

export default App;
