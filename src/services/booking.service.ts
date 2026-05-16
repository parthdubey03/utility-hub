import { BookingRequest, ApiResponse } from "@/types";
import { createClient } from "@/utils/supabase/client";

const supabase = createClient();

export const createBooking = async (
  bookingData: Omit<BookingRequest, "id" | "status" | "createdAt" | "updatedAt">
): Promise<ApiResponse<BookingRequest>> => {
  const { data, error } = await supabase
    .from("bookings")
    .insert([
      {
        full_name: bookingData.fullName,
        phone_number: bookingData.phoneNumber,
        address: bookingData.address,
        city: bookingData.city,
        service_category: bookingData.serviceCategory,
        preferred_date: bookingData.preferredDate,
        preferred_time: bookingData.preferredTime,
        problem_description: bookingData.problemDescription,
        image_url: bookingData.imageUrl,
        status: "pending",
      },
    ])
    .select()
    .single();

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  return {
    success: true,
    data: mapDbBookingToBookingRequest(data),
    message: "Booking submitted successfully!",
  };
};

export const getBookings = async (): Promise<BookingRequest[]> => {
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) return [];

  return data.map(mapDbBookingToBookingRequest);
};

// Helper to map snake_case DB fields to camelCase frontend types
const mapDbBookingToBookingRequest = (dbBooking: any): BookingRequest => ({
  id: dbBooking.id,
  fullName: dbBooking.full_name,
  phoneNumber: dbBooking.phone_number,
  address: dbBooking.address,
  city: dbBooking.city,
  serviceCategory: dbBooking.service_category,
  preferredDate: dbBooking.preferred_date,
  preferredTime: dbBooking.preferred_time,
  problemDescription: dbBooking.problem_description,
  imageUrl: dbBooking.image_url,
  status: dbBooking.status,
  assignedWorkerId: dbBooking.assigned_worker_id,
  createdAt: dbBooking.created_at,
  updatedAt: dbBooking.updated_at,
});
