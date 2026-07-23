export type Language = 'en' | 'hi' | 'hinglish';

export interface WorkItem {
  id: string;
  title: string;
  category: string;
  description: string;
  images: string[]; // Base64 or object URLs
  beforeImage?: string;
  afterImage?: string;
  date: string;
  clientName?: string;
  location?: string;
  price?: string;
  featured?: boolean;
  tags: string[];
  createdAt: number;
}

export interface UserProfile {
  name: string;
  profession: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  about: string;
  avatarUrl: string;
  bannerUrl: string;
  experienceYears: string;
  rating: number;
  totalProjectsCompleted: number;
}

export type ViewMode = 'grid' | 'masonry' | 'compact';
