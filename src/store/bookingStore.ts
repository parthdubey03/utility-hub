import { create } from 'zustand';
import { BookingRequest } from '../types';

interface BookingStore {
  currentBooking: Partial<BookingRequest> | null;
  lastBookingId: string | null;
  setBooking: (booking: Partial<BookingRequest>) => void;
  setLastBookingId: (id: string) => void;
  resetBooking: () => void;
}

export const useBookingStore = create<BookingStore>((set) => ({
  currentBooking: null,
  lastBookingId: null,
  setBooking: (booking) => set({ currentBooking: booking }),
  setLastBookingId: (id) => set({ lastBookingId: id }),
  resetBooking: () => set({ currentBooking: null }),
}));
