import React from 'react';
import { Link } from 'react-router-dom';

interface AboutPageProps {
  onOpenEstimate: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenEstimate }) => {
  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero Section */}
      <section className="relative flex items-center overflow-hidden py-20 md:py-28 bg-[#0F172A] text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
            alt="Luxury Interior"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1 bg-[#D4AF37]/20 border border-[#D4AF37]/40 rounded-full text-[#FED65B] font-semibold text-xs mb-6 uppercase tracking-widest font-headline">
              35 Years of Excellence
            </span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight font-headline text-white">
              Mastering the Art of the <br />
              <span className="text-[#FED65B]">Perfect Finish</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/80 mb-10 leading-relaxed font-body">
              From historic restorations to modern kitchen transformations, we bring a decade-star standard to every brushstroke.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/portfolio"
                className="px-8 py-4 bg-[#D4AF37] text-[#0F172A] rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-[#FFE088] transition-all shadow-xl text-center font-headline"
              >
                View Our Projects
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 glass-card text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all border border-white/30 text-center font-headline"
              >
                Learn Our Process
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Legacy & Mission */}
      <section className="py-16 md:py-24 max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 order-2 md:order-1">
            <div>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A] mb-4 font-headline">
                Our Legacy of Precision
              </h2>
              <div className="w-16 h-1.5 bg-[#D4AF37] rounded-full"></div>
            </div>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-body">
              At A+ 10 Star Painting &amp; Kitchen Cabinets, we believe your home is your sanctuary. Our mission is to enhance that sanctuary through meticulous craftsmanship, unwavering integrity, and a dedication to detail.
            </p>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-body">
              Founded on "Old World" quality combined with modern technology, we deliver factory-level finishes on kitchen cabinets and gallery-quality walls.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-[#EFF4FF] p-5 rounded-2xl border border-[#E2E8F0]">
                <div className="text-[#D4AF37] font-extrabold text-3xl sm:text-4xl font-headline">
                  15k+
                </div>
                <div className="text-xs text-[#475569] uppercase font-semibold tracking-wider mt-1">
                  Rooms Painted
                </div>
              </div>

              <div className="bg-[#EFF4FF] p-5 rounded-2xl border border-[#E2E8F0]">
                <div className="text-[#D4AF37] font-extrabold text-3xl sm:text-4xl font-headline">
                  850+
                </div>
                <div className="text-xs text-[#475569] uppercase font-semibold tracking-wider mt-1">
                  Kitchens Refined
                </div>
              </div>
            </div>
          </div>

          <div className="relative order-1 md:order-2">
            <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-3xl -rotate-2"></div>
            <div className="relative glass-card p-3 rounded-2xl shadow-2xl overflow-hidden border border-[#E2E8F0]">
              <img
                src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80"
                alt="Painter Craftsmanship"
                className="rounded-xl w-full h-[320px] sm:h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="bg-[#EFF4FF] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="bg-white rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-xl border border-[#E2E8F0]">
            <div className="w-full md:w-5/12 h-[350px] md:h-auto relative">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                alt="Eydie Schultz Founder"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="w-full md:w-7/12 p-8 sm:p-12 md:p-16 flex flex-col justify-center">
              <span className="text-[#D4AF37] font-bold text-xs uppercase tracking-widest mb-3 font-headline">
                Founder &amp; Visionary
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-6 font-headline">
                Eydie Schultz
              </h2>

              <div className="relative mb-6">
                <p className="text-base sm:text-lg md:text-xl text-[#0F172A] italic font-medium leading-relaxed">
                  “I didn't just learn this trade; I inherited a legacy of perfection. My father taught me that a job isn't done until the client sees their reflection in the work.”
                </p>
              </div>

              <div className="space-y-4 text-[#475569] text-sm leading-relaxed mb-8">
                <p>
                  Eydie Schultz has spent over 35 years in the painting and remodeling industry, continuing the rigorous standards established by her father.
                </p>
                <p>
                  Her hands-on approach ensures that every crew member adheres to the "10-Star" protocol, a proprietary quality control system she developed.
                </p>
              </div>

              <div className="p-5 bg-[#F8FAFC] rounded-2xl border border-[#D4AF37]/20 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[#D4AF37] text-2xl fill-1">verified</span>
                </div>
                <div>
                  <div className="font-bold text-[#0F172A] text-sm font-headline">
                    Certified Master Painter
                  </div>
                  <div className="text-xs text-[#475569]">
                    Lead-Safe Certified &amp; Fully Insured
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 max-w-[1280px] mx-auto px-5 md:px-10 text-center">
        <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A] mb-12 font-headline">
          The Pillars of 10-Star Service
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-[#E2E8F0] text-center">
            <div className="w-16 h-16 bg-[#F1F5F9] rounded-full flex items-center justify-center mx-auto mb-6 text-[#D4AF37]">
              <span className="material-symbols-outlined text-3xl">gavel</span>
            </div>
            <h3 className="font-bold text-xl text-[#0F172A] mb-3 font-headline">
              Uncompromising Ethics
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Transparent pricing, honest timelines, and a commitment to doing what is right on every job site.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-[#E2E8F0] text-center">
            <div className="w-16 h-16 bg-[#F1F5F9] rounded-full flex items-center justify-center mx-auto mb-6 text-[#D4AF37]">
              <span className="material-symbols-outlined text-3xl">handshake</span>
            </div>
            <h3 className="font-bold text-xl text-[#0F172A] mb-3 font-headline">
              Absolute Integrity
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              We treat every home as if it were our own, protecting your furniture, flooring, and peace of mind.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-[#E2E8F0] text-center">
            <div className="w-16 h-16 bg-[#F1F5F9] rounded-full flex items-center justify-center mx-auto mb-6 text-[#D4AF37]">
              <span className="material-symbols-outlined text-3xl">star</span>
            </div>
            <h3 className="font-bold text-xl text-[#0F172A] mb-3 font-headline">
              Guaranteed Satisfaction
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Our job isn't complete until you are 100% delighted with the final transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 md:py-24 bg-[#0F172A] text-white">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="text-center mb-16">
            <span className="text-[#FED65B] font-bold text-xs uppercase tracking-widest mb-3 block font-headline">
              Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-headline text-white">
              35 Years of Evolution
            </h2>
          </div>

          <div className="space-y-12 max-w-3xl mx-auto">
            {/* 1989 */}
            <div className="bg-white/5 p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col sm:flex-row gap-6 items-start">
              <span className="bg-[#D4AF37] text-[#0F172A] font-extrabold px-4 py-1.5 rounded-full text-sm font-headline shrink-0">
                1989
              </span>
              <div>
                <h3 className="text-xl font-bold text-white mb-2 font-headline">The Foundation</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Eydie begins her apprenticeship under her father, mastering the fundamentals of surface preparation, wood staining, and brush precision.
                </p>
              </div>
            </div>

            {/* 2004 */}
            <div className="bg-white/5 p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col sm:flex-row gap-6 items-start">
              <span className="bg-[#D4AF37] text-[#0F172A] font-extrabold px-4 py-1.5 rounded-full text-sm font-headline shrink-0">
                2004
              </span>
              <div>
                <h3 className="text-xl font-bold text-white mb-2 font-headline">Expansion of Expertise</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  A+ 10 Star Painting launches its Cabinet Refinishing division, bringing factory-grade spray coating technology directly into luxury residences.
                </p>
              </div>
            </div>

            {/* Today */}
            <div className="bg-white/5 p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col sm:flex-row gap-6 items-start">
              <span className="bg-[#D4AF37] text-[#0F172A] font-extrabold px-4 py-1.5 rounded-full text-sm font-headline shrink-0">
                Today
              </span>
              <div>
                <h3 className="text-xl font-bold text-white mb-2 font-headline">The Standard of Excellence</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Operating as a premier high-end specialist, serving the region's most exclusive residences with bespoke color consulting and zero-VOC coatings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#F8FAFC] px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto bg-[#131B2E] text-white rounded-3xl p-8 sm:p-14 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold mb-4 font-headline text-white">
            Ready to Start Your Transformation?
          </h2>
          <p className="text-white/70 text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
            Experience the difference that 35 years of meticulous heritage makes. Book your consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onOpenEstimate}
              className="bg-[#FED65B] text-[#0F172A] px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-[#FFE088] transition-colors font-headline cursor-pointer"
            >
              Get a Free Estimate
            </button>
            <Link
              to="/contact"
              className="border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-colors font-headline text-center"
            >
              Contact Our Studio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
