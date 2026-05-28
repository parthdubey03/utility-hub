export type ServiceCategory =
  | 'ac-repair'
  | 'refrigerator-repair'
  | 'washing-machine-repair'
  | 'microwave-repair'
  | 'led-tv-repair'
  | 'beauty-salon'
  | 'plumbing'
  | 'electrician';

export type BookingStatus = 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'rescheduled';

export interface PricingPlan {
  id: string;
  name: string;
  desc: string;
  price: number;
  note?: string;
  popular?: boolean;
  subCategory?: string; // Optional sub-category for grouping plans
  duration?: string; // Optional duration of the service (e.g. "60 mins")
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  category: ServiceCategory;
  description: string;
  longDescription?: string;
  icon: string;
  image: string;
  startingPrice: number;
  rating: number;
  reviewCount: number;
  serviceInclusions?: string[];
  commonIssues?: string[];
  faqItems?: Array<{ question: string; answer: string }>;
  pricingPlans: PricingPlan[];
}

export interface BookingLineItem {
  id: string; // Dynamic client-side temp_ id, maps to UUID on backend
  serviceCategory: ServiceCategory;
  subCategory?: string; // e.g. 'waxing', 'facials' for Salon
  planId: string;
  planName: string;
  price: number;
  quantity: number; // Prevent duplicate spam via quantity merge logic
  duration?: string;
  assignedWorkerId?: string; // Decoupled worker assignment per item
  status: BookingStatus;
}

export interface BookingRequest {
  id: string;
  fullName: string;
  phoneNumber: string;
  address: string;
  city: string;
  serviceCategory: ServiceCategory; // Main service category for fallback
  preferredDate: string;
  preferredTime: string;
  problemDescription: string;
  imageUrl?: string;
  status: BookingStatus;
  assignedWorkerId?: string; // Primary assigned worker for fallback
  createdAt: string;
  updatedAt: string;
  
  // New structured fields
  lineItems?: BookingLineItem[];
  subtotal?: number;
  tax?: number;
  grandTotal?: number;
}

export interface Worker {
  id: string;
  workerId: string;
  name: string;
  phone: string;
  alternatePhone?: string;
  aadhaarNumber: string;
  panNumber?: string;
  fullAddress: string;
  categories: ServiceCategory[];
  rating: number;
  completedJobs: number;
  isAvailable: boolean;
  assignedBookings: string[];
}

export interface Testimonial {
  id: string;
  customerName: string;
  serviceType: string;
  rating: number;
  comment: string;
  date: string;
  city: string;
  image?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface DashboardStats {
  totalBookings: number;
  pendingRequests: number;
  completedRequests: number;
  activeWorkers: number;
  totalWorkers: number;
}
