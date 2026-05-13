import { DashboardStats, BookingRequest, ApiResponse, Worker } from "@/types";
import { getBookings } from "./booking.service";

export const getDashboardStats = async (): Promise<ApiResponse<DashboardStats>> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const bookings = await getBookings();

  return {
    success: true,
    data: {
      totalBookings: bookings.length + 120,
      pendingRequests: bookings.filter((b) => b.status === "pending").length + 5,
      completedRequests: 84,
      activeWorkers: 42,
      totalWorkers: 50,
    },
  };
};

export const getAdminBookings = async (): Promise<ApiResponse<BookingRequest[]>> => {
  const bookings = await getBookings();
  return {
    success: true,
    data: bookings,
  };
};

export const updateBookingStatus = async (
  id: string,
  status: BookingRequest["status"]
): Promise<ApiResponse<BookingRequest>> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const bookings = await getBookings();
  const booking = bookings.find((b) => b.id === id);
  if (!booking) {
    return {
      success: false,
      message: "Booking not found",
    };
  }
  return {
    success: true,
    data: { ...booking, status },
  };
};

export const getWorkers = async (): Promise<ApiResponse<Worker[]>> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    success: true,
    data: [
      {
        id: "W001",
        name: "Rahul Sharma",
        phone: "9876543210",
        categories: ["ac-repair", "electrician"],
        rating: 4.8,
        completedJobs: 156,
        isAvailable: true,
        assignedBookings: [],
      },
      {
        id: "W002",
        name: "Vikram Singh",
        phone: "9876543211",
        categories: ["plumbing"],
        rating: 4.5,
        completedJobs: 89,
        isAvailable: true,
        assignedBookings: [],
      },
    ],
  };
};
