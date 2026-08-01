import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../data/content';

interface ServicesPageProps {
  onOpenEstimate: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenEstimate }) => {
  const workflowSteps = [
    {
      num: 1,
      title: 'Consultation',
      icon: 'event_available',
      description: 'Initial on-site assessment and project scoping to understand your specific needs.',
    },
    {
      num: 2,
      title: 'Design',
      icon: 'draw',
      description: 'Color matching and digital rendering of your vision to ensure a perfect result.',
    },
    {
      num: 3,
      title: 'Material Selection',
      icon: 'inventory_2',
      description: 'Sourcing premium paints and high-grade cabinetry components for durability.',
    },
    {
      num: 4,
      title: 'Installation',
      icon: 'engineering',
      description: 'Meticulous craftsmanship with our 10-star clean-work guarantee.',
    },
    {
      num: 5,
      title: 'Final Inspection',
      icon: 'verified',
      description: 'The 10-star sign-off ensures every detail meets our uncompromising standards.',
    },
  ];

  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero Header */}
      <header className="relative py-16 sm:py-24 bg-white overflow-hidden border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#D4AF37]/15 text-[#735C00] font-semibold text-xs mb-4 uppercase tracking-widest font-headline">
            Master Craftsmanship
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#0F172A] mb-6 font-headline leading-tight">
            Elevating Homes with <br />
            <span className="text-[#D4AF37] italic">10-Star Precision</span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-[#475569] mb-10 leading-relaxed font-body">
            Specializing in luxury residential painting and bespoke kitchen cabinet restorations. We don't just finish surfaces; we create lasting masterpieces.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <button
              onClick={onOpenEstimate}
              className="w-full sm:w-auto bg-[#D4AF37] text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-[#735C00] active:scale-95 transition-all font-headline cursor-pointer"
            >
              Book a Consultation
            </button>
            <Link
              to="/portfolio"
              className="w-full sm:w-auto border-2 border-[#D4AF37] text-[#735C00] px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37]/10 active:scale-95 transition-all text-center font-headline"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </header>

      {/* Services Grid Section */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="text-left mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F172A] mb-3 font-headline">
              Our Premium Services
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              A comprehensive suite of artisan-grade finishing services tailored for the discerning homeowner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: Residential & Commercial Painting */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-md border border-[#E2E8F0] hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="h-60 w-full overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80"
                    alt="Residential & Commercial Painting"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl fill-1">format_paint</span>
                    <h3 className="font-bold text-xl text-[#0F172A] font-headline">
                      Residential &amp; Commercial Painting
                    </h3>
                  </div>
                  <p className="text-[#475569] text-sm leading-relaxed mb-6">
                    Using zero-VOC, ultra-premium coatings for a flawless, durable finish that defines your space.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <button
                  onClick={onOpenEstimate}
                  className="flex items-center gap-2 text-[#D4AF37] font-bold text-xs uppercase tracking-wider hover:gap-3 transition-all font-headline cursor-pointer"
                >
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Card 2: Cabinet Restoration */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-md border border-[#E2E8F0] hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="h-60 w-full overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80"
                    alt="Cabinet Restoration"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl fill-1">kitchen</span>
                    <h3 className="font-bold text-xl text-[#0F172A] font-headline">
                      Cabinet Restoration
                    </h3>
                  </div>
                  <p className="text-[#475569] text-sm leading-relaxed mb-6">
                    Breathe new life into your kitchen with artisan wood restoration and high-performance factory finishes.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <button
                  onClick={onOpenEstimate}
                  className="flex items-center gap-2 text-[#D4AF37] font-bold text-xs uppercase tracking-wider hover:gap-3 transition-all font-headline cursor-pointer"
                >
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Card 3: Color & Design Consultation (Gold Highlight Card) */}
            <div className="group bg-[#D4AF37] rounded-2xl p-6 shadow-md flex flex-col justify-between text-white hover:bg-[#735C00] transition-colors duration-300">
              <div>
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6 text-[#735C00] shadow-sm">
                  <span className="material-symbols-outlined text-2xl">palette</span>
                </div>
                <h3 className="font-bold text-xl text-white mb-3 font-headline">
                  Color &amp; Design Consultation
                </h3>
                <p className="text-white/90 text-sm leading-relaxed mb-6">
                  Expert guidance on palette selection to harmonize with your lighting, architecture, and personal decor style.
                </p>
              </div>
              <div>
                <button
                  onClick={onOpenEstimate}
                  className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-wider hover:gap-3 transition-all font-headline cursor-pointer"
                >
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-base">chevron_right</span>
                </button>
              </div>
            </div>

            {/* Card 4: Remodel & Installation */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-md border border-[#E2E8F0] hover:shadow-xl transition-all duration-300 flex flex-col justify-between md:col-span-2 lg:col-span-1">
              <div>
                <div className="h-60 w-full overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80"
                    alt="Remodel & Installation"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-[#0F172A] mb-3 font-headline">
                    Remodel &amp; Installation
                  </h3>
                  <p className="text-[#475569] text-sm leading-relaxed mb-6">
                    Complete kitchen transformations from structural planning to professional hardware mounting and tile backsplashes.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <button
                  onClick={onOpenEstimate}
                  className="w-full bg-[#FED65B] text-[#745C00] font-bold px-6 py-3 rounded-lg text-xs uppercase tracking-wider hover:bg-[#FFE088] transition-colors cursor-pointer font-headline"
                >
                  Book Appointment
                </button>
              </div>
            </div>

            {/* Card 5 & 6 Stack: Drywall & Carpentry */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:col-span-2 lg:col-span-2 gap-6">
              <div className="bg-[#EFF4FF] rounded-2xl p-6 border border-[#E2E8F0] flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-lg text-[#0F172A] mb-2 font-headline">
                    Drywall Finishing
                  </h4>
                  <p className="text-[#475569] text-sm mb-4 leading-relaxed">
                    Level 5 finishes and expert repairs that ensure your paint looks perfect from every angle under natural light.
                  </p>
                </div>
                <button
                  onClick={onOpenEstimate}
                  className="text-[#D4AF37] font-bold text-xs uppercase tracking-wider flex items-center gap-1 hover:gap-2 transition-all cursor-pointer font-headline"
                >
                  <span>Inquire</span>
                  <span className="material-symbols-outlined text-base">east</span>
                </button>
              </div>

              <div className="bg-[#EFF4FF] rounded-2xl p-6 border border-[#E2E8F0] flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-lg text-[#0F172A] mb-2 font-headline">
                    Artisan Carpentry
                  </h4>
                  <p className="text-[#475569] text-sm mb-4 leading-relaxed">
                    Trim work, crown molding, wainscoting, and custom wood features that add lasting architectural value.
                  </p>
                </div>
                <button
                  onClick={onOpenEstimate}
                  className="text-[#D4AF37] font-bold text-xs uppercase tracking-wider flex items-center gap-1 hover:gap-2 transition-all cursor-pointer font-headline"
                >
                  <span>Inquire</span>
                  <span className="material-symbols-outlined text-base">east</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section: The 10-Star Workflow */}
      <section className="py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F172A] mb-3 font-headline">
              The 10-Star Workflow
            </h2>
            <p className="text-sm sm:text-base text-[#475569] max-w-xl mx-auto">
              Precision at every phase. Our structured approach guarantees quality and total satisfaction.
            </p>
          </div>

          {/* Timeline Items */}
          <div className="max-w-2xl mx-auto space-y-2">
            {workflowSteps.map((step) => (
              <div key={step.num} className="flex gap-4 group">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37] text-white flex items-center justify-center font-bold text-sm shadow-md z-10 shrink-0 font-headline">
                    {step.num}
                  </div>
                  {step.num < 5 && (
                    <div className="w-[2px] flex-grow bg-[#E2E8F0] my-1 group-hover:bg-[#D4AF37]/50 transition-colors"></div>
                  )}
                </div>

                <div className="pb-10 pt-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-[#D4AF37] text-xl">
                      {step.icon}
                    </span>
                    <h4 className="font-bold text-lg text-[#0F172A] font-headline">
                      {step.title}
                    </h4>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#F8FAFC] px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto bg-[#0F172A] text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 font-headline text-white">
              Ready to transform your space?
            </h2>
            <p className="text-white/70 text-sm sm:text-base mb-8 leading-relaxed">
              Join hundreds of satisfied homeowners who have experienced the A Plus 10 Star difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onOpenEstimate}
                className="bg-[#D4AF37] text-[#0F172A] px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 hover:bg-[#FFE088] transition-colors font-headline cursor-pointer"
              >
                <span>Start Your Estimate</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
              <a
                href="tel:8001234567"
                className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white/20 transition-colors font-headline text-center"
              >
                Call (800) 123-4567
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
