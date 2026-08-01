import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  onOpenEstimate: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEstimate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-[#E2E8F0]'
          : 'bg-white/90 backdrop-blur-md border-b border-[#E2E8F0]/60'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 h-16 md:h-20 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="material-symbols-outlined text-[#D4AF37] text-2xl md:text-3xl fill-1 group-hover:scale-110 transition-transform">
            format_paint
          </span>
          <div className="flex flex-col">
            <span className="font-bold text-sm md:text-lg leading-none text-[#0F172A] uppercase tracking-tighter font-headline">
              A+ 10 STAR
            </span>
            <span className="text-[#D4AF37] font-bold text-xs md:text-sm tracking-widest uppercase font-headline">
              PAINTING
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-semibold text-sm tracking-wide transition-colors duration-200 py-1 ${
                isActive(link.path)
                  ? 'text-[#D4AF37] border-b-2 border-[#D4AF37]'
                  : 'text-[#475569] hover:text-[#D4AF37]'
              }`}
            >
              {link.name}
            </Link>
          ))}

          <button
            onClick={onOpenEstimate}
            className="bg-[#0F172A] text-white px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#D4AF37] hover:text-[#0F172A] active:scale-95 transition-all duration-200 cursor-pointer flex items-center gap-1.5"
          >
            <span>Get Free Estimate</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </nav>

        {/* Mobile Right Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={onOpenEstimate}
            className="bg-[#0F172A] text-white px-3.5 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-sm active:scale-95 transition-transform"
          >
            Estimate
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#0F172A] p-2 focus:outline-none rounded-lg hover:bg-[#F1F5F9]"
            aria-label="Toggle navigation menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E2E8F0] shadow-xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col px-5 pt-3 pb-6 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl font-semibold text-sm transition-colors ${
                  isActive(link.path)
                    ? 'bg-[#FED65B]/20 text-[#0F172A] border-l-4 border-[#D4AF37]'
                    : 'text-[#475569] hover:bg-[#F8FAFC]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEstimate();
                }}
                className="w-full bg-[#D4AF37] text-[#0F172A] py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs shadow-md flex items-center justify-center gap-2"
              >
                <span>Free Instant Estimate</span>
                <span className="material-symbols-outlined text-sm">calculate</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
