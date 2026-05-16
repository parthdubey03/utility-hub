import { DashboardStats, BookingRequest, ApiResponse, Worker } from "@/types";
import { getBookings } from "./booking.service";
import { createClient } from "@/utils/supabase/client";

const supabase = createClient();

export const getDashboardStats = async (): Promise<ApiResponse<DashboardStats>> => {
  const { data: bookings, error: bError } = await supabase.from("bookings").select("status");
  const { count: totalWorkers, error: wError } = await supabase.from("workers").select("*", { count: "exact", head: true });

  if (bError || wError) {
    return { success: false, error: "Failed to fetch stats" };
  }

  const stats: DashboardStats = {
    totalBookings: bookings?.length || 0,
    pendingRequests: bookings?.filter(b => b.status === "pending").length || 0,
    completedRequests: bookings?.filter(b => b.status === "completed").length || 0,
    activeWorkers: totalWorkers ? Math.ceil(totalWorkers * 0.8) : 0, // Mocked active ratio
    totalWorkers: totalWorkers || 0,
  };

  return {
    success: true,
    data: stats,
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
  const { data, error } = await supabase
    .from("bookings")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  return {
    success: true,
    data: mapDbBookingToBookingRequest(data),
  };
};

export const getWorkers = async (): Promise<ApiResponse<Worker[]>> => {
  const { data, error } = await supabase
    .from("workers")
    .select("*")
    .order("name", { ascending: true });

  if (error || !data) {
    return { success: false, error: error?.message || "Failed to fetch workers" };
  }

  return {
    success: true,
    data: data.map(w => ({
      id: w.id,
      name: w.name,
      phone: w.phone,
      categories: w.categories,
      rating: Number(w.rating),
      completedJobs: w.completed_jobs,
      isAvailable: w.is_available,
      assignedBookings: [], // Can be populated if needed
    })),
  };
};

export const rescheduleBooking = async (
  id: string,
  newDate: string,
  newTime: string
): Promise<ApiResponse<BookingRequest>> => {
  const { data, error } = await supabase
    .from("bookings")
    .update({ 
      preferred_date: newDate, 
      preferred_time: newTime, 
      status: "rescheduled",
      updated_at: new Date().toISOString() 
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  return {
    success: true,
    data: mapDbBookingToBookingRequest(data),
  };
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
