import React from 'react';
import { Link } from 'react-router-dom';

interface FooterProps {
  onOpenEstimate: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenEstimate }) => {
  return (
    <footer className="bg-[#0F172A] text-white pt-16 pb-10 border-t border-[#E2E8F0]/10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12">
          {/* Brand Col */}
          <div className="md:col-span-5 lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#D4AF37] text-3xl fill-1">
                format_paint
              </span>
              <span className="font-bold text-xl text-white uppercase tracking-tighter font-headline">
                A+ 10 STAR PAINTING
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-sm">
              Setting the gold standard for premium home improvements since 1989. Meticulous detail, factory-grade cabinet finishes, and unparalleled residential painting quality.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="bg-[#D4AF37]/20 text-[#D4AF37] px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest border border-[#D4AF37]/30">
                ★ 10-Star Protocol
              </span>
              <span className="text-white/60 text-xs">Licensed & Fully Insured</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 lg:col-span-2">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4 font-headline text-[#D4AF37]">
              Quick Links
            </h4>
            <ul className="space-y-3 text-white/70 text-xs font-medium">
              <li>
                <Link to="/" className="hover:text-[#D4AF37] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D4AF37] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#D4AF37] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-[#D4AF37] transition-colors">
                  Project Gallery
                </Link>
              </li>
              <li>
                <button
                  onClick={onOpenEstimate}
                  className="hover:text-[#D4AF37] transition-colors text-left"
                >
                  Free Estimate
                </button>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4 font-headline text-[#D4AF37]">
              Our Services
            </h4>
            <ul className="space-y-3 text-white/70 text-xs font-medium">
              <li>
                <Link to="/services" className="hover:text-[#D4AF37] transition-colors">
                  Residential Painting
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#D4AF37] transition-colors">
                  Kitchen Cabinet Restoration
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#D4AF37] transition-colors">
                  Home Remodeling & Renovations
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#D4AF37] transition-colors">
                  Color & Design Consultation
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#D4AF37] transition-colors">
                  Level 5 Drywall Finishing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Support */}
          <div className="md:col-span-12 lg:col-span-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4 font-headline text-[#D4AF37]">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-white/70 text-xs">
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#D4AF37] text-lg">call</span>
                <span>(800) 123-4567</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#D4AF37] text-lg">mail</span>
                <span>info@aplus10star.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[#D4AF37] text-lg mt-0.5">location_on</span>
                <span>123 Artisan Way, Luxury Heights, CA 90210</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#D4AF37] text-lg">schedule</span>
                <span>Mon–Fri: 8am–6pm | Sat: 9am–4pm</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-white/40 text-[11px] uppercase tracking-widest">
            © 2024 A PLUS 10 STAR PAINTING & KITCHEN CABINETS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-6 text-white/50 text-xs">
            <Link to="/contact" className="hover:text-[#D4AF37] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-[#D4AF37] transition-colors">
              Terms of Service
            </Link>
            <Link to="/contact" className="hover:text-[#D4AF37] transition-colors">
              License Info
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
