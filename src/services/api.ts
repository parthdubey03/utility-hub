import { BookingRequest, Service, Worker, Testimonial, ApiResponse, DashboardStats } from '../types';
import { mockServices } from '../mock/services.mock';
import { mockBookings } from '../mock/bookings.mock';
import { mockWorkers } from '../mock/workers.mock';
import { mockTestimonials } from '../mock/testimonials.mock';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  services: {
    getAll: async (): Promise<ApiResponse<Service[]>> => {
      await delay(500);
      return { success: true, data: mockServices };
    },
    getBySlug: async (slug: string): Promise<ApiResponse<Service>> => {
      await delay(300);
      const service = mockServices.find(s => s.slug === slug);
      if (!service) return { success: false, error: 'Service not found' };
      return { success: true, data: service };
    },
    getFeatured: async (limit = 6): Promise<ApiResponse<Service[]>> => {
      await delay(400);
      return { success: true, data: mockServices.slice(0, limit) };
    },
  },
  bookings: {
    create: async (data: Partial<BookingRequest>): Promise<ApiResponse<BookingRequest>> => {
      await delay(800);
      const newBooking: BookingRequest = {
        id: `BOOK-${Date.now()}`,
        fullName: data.fullName || '',
        phoneNumber: data.phoneNumber || '',
        address: data.address || '',
        city: data.city || '',
        serviceCategory: data.serviceCategory || 'ac-repair',
        preferredDate: data.preferredDate || '',
        preferredTime: data.preferredTime || '',
        problemDescription: data.problemDescription || '',
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockBookings.push(newBooking);
      return { success: true, data: newBooking, message: 'Booking created successfully' };
    },
    getAll: async (): Promise<ApiResponse<BookingRequest[]>> => {
      await delay(500);
      return { success: true, data: [...mockBookings] };
    },
    updateStatus: async (id: string, status: BookingRequest['status']): Promise<ApiResponse<BookingRequest>> => {
      await delay(400);
      const booking = mockBookings.find(b => b.id === id);
      if (!booking) return { success: false, error: 'Booking not found' };
      booking.status = status;
      booking.updatedAt = new Date().toISOString();
      return { success: true, data: booking };
    },
  },
  workers: {
    getAll: async (): Promise<ApiResponse<Worker[]>> => {
      await delay(500);
      return { success: true, data: mockWorkers };
    },
  },
  testimonials: {
    getAll: async (): Promise<ApiResponse<Testimonial[]>> => {
      await delay(400);
      return { success: true, data: mockTestimonials };
    },
  },
  dashboard: {
    getStats: async (): Promise<ApiResponse<DashboardStats>> => {
      await delay(600);
      return {
        success: true,
        data: {
          totalBookings: mockBookings.length,
          pendingRequests: mockBookings.filter(b => b.status === 'pending').length,
          completedRequests: mockBookings.filter(b => b.status === 'completed').length,
          activeWorkers: mockWorkers.filter(w => w.isAvailable).length,
          totalWorkers: mockWorkers.length,
        },
      };
    },
  },
};
