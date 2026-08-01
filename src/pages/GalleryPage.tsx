import React, { useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/content';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

interface GalleryPageProps {
  onOpenEstimate: () => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onOpenEstimate }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Transformations' },
    { id: 'cabinets', name: 'Kitchen Cabinets' },
    { id: 'interior', name: 'Interior Painting' },
    { id: 'exterior', name: 'Exterior Painting' },
    { id: 'remodel', name: 'Full Remodel' },
  ];

  const filteredProjects = activeCategory === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-16 sm:pt-20">
      {/* Header */}
      <section className="py-16 md:py-20 bg-[#0F172A] text-white">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#D4AF37]/20 text-[#FED65B] font-bold text-xs uppercase tracking-widest mb-4 font-headline border border-[#D4AF37]/30">
            Interactive Showcase
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-headline mb-4 text-white">
            10-Star Project Portfolio
          </h1>
          <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Drag the interactive before &amp; after slider on each project to see the transformation powered by artisan craftsmanship and factory-grade finishes.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-[#E2E8F0] sticky top-16 z-30">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-wrap gap-2.5 justify-center">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all cursor-pointer font-headline ${
                activeCategory === cat.id
                  ? 'bg-[#0F172A] text-white shadow-md'
                  : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-[#F8FAFC] px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto space-y-16">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className={`bg-white rounded-3xl p-6 sm:p-10 border border-[#E2E8F0] shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Slider Component */}
              <div className="lg:col-span-7 h-[320px] sm:h-[420px]">
                <BeforeAfterSlider
                  beforeImage={project.beforeImage}
                  afterImage={project.afterImage}
                  className="w-full h-full"
                />
              </div>

              {/* Description */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="bg-[#FED65B] text-[#0F172A] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest font-headline">
                    {project.category}
                  </span>
                  <span className="text-xs text-[#475569] font-medium">• {project.location}</span>
                </div>

                <h3 className="text-2xl font-bold text-[#0F172A] font-headline">
                  {project.title}
                </h3>

                <p className="text-sm text-[#475569] leading-relaxed">
                  {project.description}
                </p>

                <div className="pt-2 flex items-center justify-between border-t border-[#E2E8F0] text-xs text-[#475569]">
                  <span>Timeline: <strong className="text-[#0F172A]">{project.duration}</strong></span>
                  <span>Finish: <strong className="text-[#D4AF37]">10-Star Factory Grade</strong></span>
                </div>

                <div className="pt-4">
                  <button
                    onClick={onOpenEstimate}
                    className="w-full bg-[#0F172A] text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#0F172A] transition-colors font-headline shadow-md cursor-pointer"
                  >
                    Request Similar Transformation
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Banner */}
      <section className="py-16 bg-[#0F172A] text-white px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-bold font-headline text-white">
            Have a Specific Vision in Mind?
          </h2>
          <p className="text-white/70 text-sm max-w-lg mx-auto">
            Schedule a complimentary on-site color and cabinet assessment with Certified Master Painter Eydie Schultz.
          </p>
          <button
            onClick={onOpenEstimate}
            className="bg-[#D4AF37] text-[#0F172A] px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#FFE088] transition-colors font-headline cursor-pointer"
          >
            Get Free Instant Quote
          </button>
        </div>
      </section>
    </div>
  );
};
