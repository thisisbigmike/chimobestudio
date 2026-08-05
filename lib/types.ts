export type CategoryType = 'All' | 'Brand Identity' | 'Poster & Print' | 'AI & 3D Art' | 'UI/UX & Web' | 'Packaging';

export interface Project {
  id: string;
  title: string;
  brand: string;
  category: CategoryType;
  year: string;
  client: string;
  thumbnail: string;
  gallery: string[];
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  tools: string[];
  featured?: boolean;
}

export interface Brand {
  id: string;
  name: string;
  logoText: string;
  category: string;
  accentColor?: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  specialization: string;
  status: string;
  avatarUrl: string;
  yearsExperience: string;
  projectsCompleted: string;
  happyBrands: string;
  awardsCount: string;
  location: string;
  whatsappNumber: string; // e.g., "1234567890" without + or spaces for wa.me link
  email: string;
  behanceUrl: string;
  dribbbleUrl: string;
  instagramUrl: string;
  twitterUrl: string;
  linkedinUrl: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}
