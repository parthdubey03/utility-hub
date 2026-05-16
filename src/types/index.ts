export type ServiceCategory =
  | 'ac-repair'
  | 'refrigerator-repair'
  | 'washing-machine-repair'
  | 'microwave-repair'
  | 'led-tv-repair'
  | 'beauty-salon'
  | 'plumbing'
  | 'electrician'
  | 'home-cleaning';

export type BookingStatus = 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'rescheduled';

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
}

export interface BookingRequest {
  id: string;
  fullName: string;
  phoneNumber: string;
  address: string;
  city: string;
  serviceCategory: ServiceCategory;
  preferredDate: string;
  preferredTime: string;
  problemDescription: string;
  imageUrl?: string;
  status: BookingStatus;
  assignedWorkerId?: string;
  createdAt: string;
  updatedAt: string;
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
