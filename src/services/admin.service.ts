import { mockApi } from './api';

export class AdminService {
  static async getDashboardStats() {
    return mockApi.dashboard.getStats();
  }
  static async getBookings() {
    return mockApi.bookings.getAll();
  }
  static async getWorkers() {
    return mockApi.workers.getAll();
  }
  static async updateBookingStatus(id: string, status: Parameters<typeof mockApi.bookings.updateStatus>[1]) {
    return mockApi.bookings.updateStatus(id, status);
  }
}
