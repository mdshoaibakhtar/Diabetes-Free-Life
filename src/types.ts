export type PageView = 'home' | 'services' | 'appointment' | 'blog' | 'gallery' | 'faq' | 'contact';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  features: string[];
  benefits: string[];
  recommendedFor: string;
  image: string;
  tag?: string;
}

export interface DoctorProfileData {
  name: string;
  title: string;
  subtitle: string;
  experience: string;
  patientsTreated: string;
  reversalRate: string;
  qualifications: string[];
  memberships: string[];
  about: string;
  philosophy: string;
  achievements: string[];
  image: string;
  rating: number;
  reviewsCount: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  category: 'Reversal' | 'Nutrition' | 'Technology' | 'Lifestyle' | 'Management';
  author: string;
  readTime: string;
  date: string;
  image: string;
  tags: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Clinic & Chambers' | 'Advanced Technology' | 'Patient Education' | 'Awards & Seminars';
  image: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Reversal' | 'Appointments' | 'Diet & Nutrition' | 'Emergency';
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  age: number;
  condition: string;
  startingHba1c: string;
  currentHba1c: string;
  timeframe: string;
  review: string;
  rating: number;
  medicationStatus: string;
  verified: boolean;
  avatar: string;
}

export interface ClinicLocation {
  id: string;
  name: string;
  area: string;
  address: string;
  phone: string;
  timings: string;
  days: string;
  landmark: string;
  mapEmbedUrl: string;
  isMain: boolean;
}

export interface AppointmentBooking {
  patientName: string;
  phone: string;
  email: string;
  age: string;
  gender: string;
  visitType: 'in-clinic' | 'online-video';
  locationId: string;
  preferredDate: string;
  preferredTimeSlot: string;
  serviceId: string;
  currentHbA1c?: string;
  symptoms: string[];
  notes?: string;
  bookingRef?: string;
  createdAt?: string;
}
