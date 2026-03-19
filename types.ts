
export interface TreatmentItem {
  name: string;
  remedy: string;
  isMujarbat?: boolean; // New flag to highlight special recipes
}

export interface TreatmentCategory {
  id: string;
  title: string;
  description: string;
  treatments: TreatmentItem[];
  iconName: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  condition: string;
  quote: string;
  rating: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

// Simple interface for locally stored treatments
export interface CustomTreatment {
  id: string;
  categoryId: string;
  name: string;
  remedy: string;
  timestamp: number;
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
}

export enum PageRoute {
  LOGIN = '/login',
  HOME = '/',
  TREATMENTS = '/treatments',
  ABOUT = '/about',
  CONTACT = '/contact',
  ADMIN = '/hakeem-panel',
}
