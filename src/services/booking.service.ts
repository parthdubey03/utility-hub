import { BookingRequest, ApiResponse } from "@/types";

// In a real app, this would interact with a database or API
let bookings: BookingRequest[] = [];

export const createBooking = async (
  bookingData: Omit<BookingRequest, "id" | "status" | "createdAt" | "updatedAt">
): Promise<ApiResponse<BookingRequest>> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const newBooking: BookingRequest = {
    ...bookingData,
    id: Math.random().toString(36).substring(2, 9),
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  // In-memory storage for mock purposes
  bookings.push(newBooking);

  return {
    success: true,
    data: newBooking,
    message: "Booking submitted successfully!",
  };
};

export const getBookings = async (): Promise<BookingRequest[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return bookings;
};
