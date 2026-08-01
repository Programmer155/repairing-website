import { ServiceItem, Testimonial, FAQItem, ProjectItem } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-painting',
    title: 'Residential Painting',
    category: 'Interior & Exterior',
    description: 'Complete interior and exterior painting with premium Benjamin Moore and Sherwin Williams finishes.',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1000&q=80',
    icon: 'house',
    features: ['Zero-VOC Ultra-Premium Coatings', 'Precision Trim & Molding Work', 'Surface Preparation & Hole Repair', '2-Coat Full Coverage Guarantee']
  },
  {
    id: 'cabinet-restoration',
    title: 'Cabinet Restoration',
    category: 'Kitchen & Bath',
    description: 'Revitalize your existing cabinets with professional refinishing or custom door replacements for a factory finish.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=80',
    icon: 'countertops',
    features: ['Factory Spray Finish', 'Hardware & Hinge Upgrades', 'Soft-Close Hinge Conversion', 'Custom Stains & Lacquer Finishes']
  },
  {
    id: 'home-remodeling',
    title: 'Home Remodeling',
    category: 'Renovation',
    description: 'Full-scale kitchen and bathroom renovations including structural updates and custom design consulting.',
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80',
    icon: 'architecture',
    features: ['Kitchen & Bath Modernization', 'Custom Countertop Matching', 'Backsplash Tile Installation', 'Lighting & Fixture Hardware']
  },
  {
    id: 'color-consultation',
    title: 'Color & Design Consultation',
    category: 'Design Service',
    description: 'Expert guidance on palette selection to harmonize with your lighting, architecture, and interior aesthetic.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
    icon: 'palette',
    features: ['Lighting Compatibility Analysis', 'Digital Renderings & Mockups', 'Custom Sample Swatch Cards', 'Architectural Color Matching']
  },
  {
    id: 'drywall-finishing',
    title: 'Drywall Finishing & Repair',
    category: 'Prep Work',
    description: 'Level 5 finishes and expert repairs that ensure your paint looks perfect from every angle under all lighting.',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1000&q=80',
    icon: 'format_paint',
    features: ['Level 5 Smooth Finish', 'Water Damage Restoration', 'Plaster & Drywall Patching', 'Seamless Texture Matching']
  },
  {
    id: 'artisan-carpentry',
    title: 'Artisan Carpentry',
    category: 'Woodwork',
    description: 'Trim work, crown molding, wainscoting, and custom wood features that add architectural value to your space.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    icon: 'precision_manufacturing',
    features: ['Crown Molding Installation', 'Custom Wainscoting & Paneling', 'Built-in Shelving', 'Baseboard & Casing Craftsmanship']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'The kitchen cabinet restoration was beyond my expectations. Eydie\'s team is truly meticulous.',
    name: 'Sarah J.',
    location: 'Luxury Heights',
    initials: 'SJ',
    rating: 5
  },
  {
    id: 't2',
    quote: 'Professional, punctual, and incredibly skilled. The interior painting of our entire home was handled with such care.',
    name: 'Michael R.',
    location: 'Oak Ridge Estates',
    initials: 'MR',
    rating: 5
  },
  {
    id: 't3',
    quote: 'The factory finish on our 20-year-old oak cabinets made our kitchen look brand new for a fraction of the replacement cost!',
    name: 'Elena & David K.',
    location: 'Bel Air Manor',
    initials: 'EK',
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How long does a typical kitchen cabinet remodel take?',
    answer: 'A professional cabinet refinishing or painting project typically takes 5 to 7 business days from start to finish. This ensures proper cleaning, sanding, priming, and multi-coat application with adequate curing time between each phase for that 10-star factory-like finish.'
  },
  {
    id: 'faq-2',
    question: 'What type of paint do you use for high-end residential projects?',
    answer: 'We exclusively use premium, designer-grade coatings from manufacturers like Benjamin Moore (Emerald & Aura) and Sherwin-Williams (Emerald & Duration). These provide superior durability, rich pigmentation, and are zero/low-VOC, ensuring a safe and beautiful environment for your family.'
  },
  {
    id: 'faq-3',
    question: 'Do you provide free color consultations?',
    answer: 'Yes! Every full-home painting project or cabinet remodel includes a complimentary consultation with our professional color specialists. We help you choose the perfect palette that complements your lighting, flooring, and furniture.'
  },
  {
    id: 'faq-4',
    question: 'Are you licensed and insured?',
    answer: 'Absolutely. A+ 10 Star Painting & Kitchen Cabinets is fully licensed, bonded, and insured. We carry comprehensive liability and workers\' compensation coverage for your total peace of mind throughout the project.'
  },
  {
    id: 'faq-5',
    question: 'How do you protect my home during the project?',
    answer: 'We adhere to our strict 10-Star Clean Work Guarantee. Every floor, countertop, furniture piece, and non-painted surface is fully masked and sealed with heavy-duty drop cloths and plastic barriers before any prep or painting begins.'
  }
];

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    title: 'Luxury Kitchen Cabinet Refinishing',
    category: 'cabinets',
    beforeImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
    location: 'Beverly Hills, CA',
    duration: '6 Days',
    description: 'Transforming dark dated oak cabinets into a vibrant modern Navy & Soft Gold two-tone island design with factory smooth lacquer.'
  },
  {
    id: 'p2',
    title: 'High-Ceiling Living Room Interior',
    category: 'interior',
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    location: 'Oak Ridge Estates',
    duration: '4 Days',
    description: 'Level 5 smooth drywall preparation with Benjamin Moore Regal Select matte finish and ultra-crisp white crown molding.'
  },
  {
    id: 'p3',
    title: 'Contemporary Villa Exterior',
    category: 'exterior',
    beforeImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    location: 'Luxury Heights',
    duration: '8 Days',
    description: 'Complete elastomeric weatherproofing coating for exterior stucco and architectural trim in modern slate navy.'
  },
  {
    id: 'p4',
    title: 'Complete Kitchen & Island Remodel',
    category: 'remodel',
    beforeImage: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80',
    location: 'Malibu Coast',
    duration: '12 Days',
    description: 'Full kitchen restoration with brass hardware installation, marble countertop protection, and custom pantry woodwork.'
  }
];
