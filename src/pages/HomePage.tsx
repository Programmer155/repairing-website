import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, TESTIMONIALS } from '../data/content';

interface HomePageProps {
  onOpenEstimate: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenEstimate }) => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with subtle zoom & dark navy overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="hero-bg-animate w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80')`,
            }}
          />
          <div className="absolute inset-0 bg-[#0F172A]/65 backdrop-brightness-90" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 py-16 text-center">
          <span className="inline-block bg-[#D4AF37] text-[#0F172A] px-3.5 py-1 rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-[0.2em] mb-4 font-headline shadow-sm">
            Since 1989
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 leading-tight font-headline max-w-3xl mx-auto">
            Premium Painting &amp; <br />
            <span className="text-[#D4AF37] italic">Cabinetry</span>
          </h1>

          <p className="text-white/85 text-sm sm:text-base md:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            Transforming luxury homes with 10-star craftsmanship and meticulous detail in every stroke.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 justify-center max-w-md mx-auto">
            <button
              onClick={onOpenEstimate}
              className="w-full sm:w-auto bg-[#D4AF37] text-[#0F172A] px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs sm:text-sm shadow-xl hover:bg-[#FFE088] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer font-headline"
            >
              <span>Free Estimate</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>

            <Link
              to="/services"
              className="w-full sm:w-auto border border-white/40 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs sm:text-sm backdrop-blur-sm hover:bg-white/10 active:scale-95 transition-all text-center font-headline"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Stats - Vertical Stack / 3 Grid */}
      <section className="py-12 bg-white px-5 md:px-10 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 p-5 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] hover:border-[#D4AF37] transition-all group">
            <div className="w-12 h-12 bg-[#D4AF37]/15 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[#D4AF37] text-2xl fill-1">verified</span>
            </div>
            <div>
              <h3 className="font-bold text-[#0F172A] font-headline text-base">35+ Years Experience</h3>
              <p className="text-xs text-[#475569]">Mastery in every project since 1989.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] hover:border-[#D4AF37] transition-all group">
            <div className="w-12 h-12 bg-[#D4AF37]/15 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[#D4AF37] text-2xl">precision_manufacturing</span>
            </div>
            <div>
              <h3 className="font-bold text-[#0F172A] font-headline text-base">Skilled Craftsmanship</h3>
              <p className="text-xs text-[#475569]">Precision in every brushstroke.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] hover:border-[#D4AF37] transition-all group">
            <div className="w-12 h-12 bg-[#D4AF37]/15 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[#D4AF37] text-2xl">payments</span>
            </div>
            <div>
              <h3 className="font-bold text-[#0F172A] font-headline text-base">Fair Pricing</h3>
              <p className="text-xs text-[#475569]">Premium quality at competitive rates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services - Cards */}
      <section className="py-16 bg-[#F1F5F9] px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F172A] mb-3 font-headline">
              Our Services
            </h2>
            <div className="w-12 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-3xl overflow-hidden shadow-md border border-[#E2E8F0] group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-52 overflow-hidden relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-[#0F172A]/80 backdrop-blur-md text-[#FED65B] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {service.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="material-symbols-outlined text-[#D4AF37] text-2xl fill-1">
                        {service.icon}
                      </span>
                      <h4 className="font-bold text-lg text-[#0F172A] font-headline">
                        {service.title}
                      </h4>
                    </div>
                    <p className="text-sm text-[#475569] leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    to="/services"
                    className="text-[#D4AF37] font-bold text-xs uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all font-headline"
                  >
                    <span>LEARN MORE</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discount Banner */}
      <section className="py-12 bg-[#0F172A] text-center px-5 md:px-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#D4AF37] opacity-5"></div>
        <div className="relative z-10 max-w-xl mx-auto">
          <div className="w-16 h-16 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-[#D4AF37]/30">
            <span className="material-symbols-outlined text-[#D4AF37] text-3xl fill-gold">
              military_tech
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 font-headline">
            Honoring Our Heroes
          </h3>

          <p className="text-white/70 text-sm mb-6 leading-relaxed">
            15% Discount for Seniors &amp; Veterans on all projects.
          </p>

          <button
            onClick={onOpenEstimate}
            className="w-full sm:w-auto bg-[#D4AF37] text-[#0F172A] px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#FFE088] transition-all cursor-pointer font-headline shadow-lg"
          >
            Claim Discount
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-10">
            <span className="text-[#D4AF37] font-bold text-[10px] uppercase tracking-[0.3em] mb-2 block font-headline">
              TESTIMONIALS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] font-headline">
              Client Feedback
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="p-6 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] relative hover:shadow-md transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[#D4AF37] text-lg fill-gold">
                      star
                    </span>
                  ))}
                </div>

                <p className="text-sm text-[#475569] italic mb-6 leading-relaxed">
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#0F172A] rounded-full flex items-center justify-center text-xs text-white font-bold font-headline">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0F172A] font-headline">
                      {t.name} <span className="font-normal text-[#475569]">— {t.location}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Box */}
      <section className="py-16 bg-[#0F172A] px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto bg-[#FED65B] rounded-[2rem] p-8 md:p-14 text-center shadow-2xl relative overflow-hidden">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F172A] mb-4 font-headline">
            Ready to Transform Your Home?
          </h2>

          <p className="text-[#0F172A]/75 text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
            Join thousands of homeowners who have elevated their spaces with our 10-star service.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 justify-center max-w-md mx-auto">
            <button
              onClick={onOpenEstimate}
              className="w-full sm:w-auto bg-[#0F172A] text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-[#0B1C30] transition-colors cursor-pointer font-headline shadow-lg"
            >
              Get Free Quote
            </button>

            <Link
              to="/portfolio"
              className="w-full sm:w-auto border border-[#0F172A]/30 text-[#0F172A] px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-[#0F172A]/10 transition-colors text-center font-headline"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
