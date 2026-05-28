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

export const updateBookingInvoice = async (
  id: string,
  problemDescription: string,
  lineItems?: any[],
  subtotal?: number,
  tax?: number,
  grandTotal?: number
): Promise<ApiResponse<BookingRequest>> => {
  const updatePayload: any = {
    problem_description: problemDescription,
    updated_at: new Date().toISOString()
  };

  if (lineItems) updatePayload.line_items = lineItems;
  if (typeof subtotal === 'number') updatePayload.subtotal = subtotal;
  if (typeof tax === 'number') updatePayload.tax = tax;
  if (typeof grandTotal === 'number') updatePayload.grand_total = grandTotal;

  const { data, error } = await supabase
    .from("bookings")
    .update(updatePayload)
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

export const assignLineItemWorker = async (
  bookingId: string,
  lineItemId: string,
  workerId: string
): Promise<ApiResponse<BookingRequest>> => {
  // 1. Fetch current booking to get existing line items
  const { data: booking, error: fError } = await supabase
    .from("bookings")
    .select("*")
    .eq("id", bookingId)
    .single();

  if (fError || !booking) return { success: false, error: "Booking not found" };

  // 2. Map line items and assign worker to the target item
  const currentLineItems = booking.line_items || [];
  const updatedLineItems = currentLineItems.map((item: any) => {
    if (item.id === lineItemId) {
      return { ...item, assignedWorkerId: workerId };
    }
    return item;
  });

  // 3. Aggregate all non-null assigned worker IDs
  const workerIdsSet = new Set<string>();
  updatedLineItems.forEach((item: any) => {
    if (item.assignedWorkerId) {
      workerIdsSet.add(item.assignedWorkerId);
    }
  });
  const assignedWorkerIdsArray = Array.from(workerIdsSet);
  const primaryWorkerId = assignedWorkerIdsArray[0] || null;

  // 4. Update columns in Supabase
  const { data, error } = await supabase
    .from("bookings")
    .update({
      line_items: updatedLineItems,
      assigned_worker_id: primaryWorkerId, // legacy fallback
      status: "confirmed", // confirm booking
      updated_at: new Date().toISOString(),
    })
    .eq("id", bookingId)
    .select()
    .single();

  if (error) return { success: false, error: error.message };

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
    data: data.map(mapDbWorkerToWorker),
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

export const getAvailableWorkers = async (date: string, time: string, currentBookingId?: string): Promise<ApiResponse<Worker[]>> => {
  // 1. Get IDs of workers who are already assigned to a booking at this date and time
  let busyQuery = supabase
    .from("bookings")
    .select("assigned_worker_id")
    .eq("preferred_date", date)
    .eq("preferred_time", time)
    .not("assigned_worker_id", "is", null);

  if (currentBookingId) {
    busyQuery = busyQuery.neq("id", currentBookingId);
  }

  const { data: busyBookings, error: bError } = await busyQuery;

  if (bError) return { success: false, error: bError.message };

  const busyWorkerIds = busyBookings?.map(b => b.assigned_worker_id) || [];

  // 2. Get all workers who are NOT in the busy list
  let query = supabase.from("workers").select("*");
  if (busyWorkerIds.length > 0) {
    query = query.filter("id", "not.in", `(${busyWorkerIds.join(",")})`);
  }

  const { data: availableWorkers, error: wError } = await query.order("name");

  if (wError) return { success: false, error: wError.message };

  return {
    success: true,
    data: availableWorkers.map(mapDbWorkerToWorker),
  };
};

export const createWorker = async (workerData: Partial<Worker>): Promise<ApiResponse<Worker>> => {
  // 1. Generate a short worker ID (e.g. W-123)
  const { count } = await supabase.from("workers").select("*", { count: "exact", head: true });
  const worker_id = `W-${String((count || 0) + 1).padStart(3, '0')}`;

  const { data, error } = await supabase
    .from("workers")
    .insert({
      worker_id,
      name: workerData.name,
      phone: workerData.phone,
      alternate_phone: workerData.alternatePhone,
      aadhaar_number: workerData.aadhaarNumber,
      pan_number: workerData.panNumber,
      full_address: workerData.fullAddress,
      categories: workerData.categories || [],
    })
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data: mapDbWorkerToWorker(data) };
};

export const assignWorker = async (bookingId: string, workerId: string): Promise<ApiResponse<BookingRequest>> => {
  const { data, error } = await supabase
    .from("bookings")
    .update({ 
      assigned_worker_id: workerId,
      status: "confirmed", // Automatically confirm when assigned
      updated_at: new Date().toISOString() 
    })
    .eq("id", bookingId)
    .select()
    .single();

  if (error) return { success: false, error: error.message };

  return {
    success: true,
    data: mapDbBookingToBookingRequest(data),
  };
};

// Helper to map snake_case DB fields to camelCase frontend types (supporting fallback)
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
  
  // Structured fields
  lineItems: dbBooking.line_items || [],
  subtotal: dbBooking.subtotal || dbBooking.grand_total || 0,
  tax: dbBooking.tax || 0,
  grandTotal: dbBooking.grand_total || 0,
});

const mapDbWorkerToWorker = (w: any): Worker => ({
  id: w.id,
  workerId: w.worker_id,
  name: w.name,
  phone: w.phone,
  alternatePhone: w.alternate_phone,
  aadhaarNumber: w.aadhaar_number,
  panNumber: w.pan_number,
  fullAddress: w.full_address,
  categories: w.categories || [],
  rating: Number(w.rating),
  completedJobs: w.completed_jobs,
  isAvailable: w.is_available,
  assignedBookings: [],
});
