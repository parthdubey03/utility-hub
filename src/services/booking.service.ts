import { BookingRequest } from '../types';
import { mockApi } from './api';

export class BookingService {
  static async createBooking(data: Partial<BookingRequest>) {
    return mockApi.bookings.create(data);
  }
  static async getBookings() {
    return mockApi.bookings.getAll();
  }
  static async updateBookingStatus(id: string, status: BookingRequest['status']) {
    return mockApi.bookings.updateStatus(id, status);
  }
}
