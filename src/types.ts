export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  icon: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location: string;
  initials: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'cabinets' | 'interior' | 'exterior' | 'remodel';
  beforeImage: string;
  afterImage: string;
  location: string;
  duration: string;
  description: string;
}

export interface EstimateRequest {
  fullName: string;
  phoneNumber: string;
  email: string;
  serviceRequired: string;
  propertyType: string;
  roomsCount: number;
  message: string;
}
