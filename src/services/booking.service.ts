import { BookingRequest, ApiResponse } from "@/types";
import { createClient } from "@/utils/supabase/client";
import { mockServices } from "@/mock/services.mock";

const supabase = createClient();

export const createBooking = async (
  bookingData: Omit<BookingRequest, "id" | "status" | "createdAt" | "updatedAt">
): Promise<ApiResponse<BookingRequest>> => {
  // 1. Backend-Side Price Recalculation (Anti-Manipulation Check)
  let calculatedSubtotal = 0;
  let recomputedLineItems = [];

  if (bookingData.lineItems && bookingData.lineItems.length > 0) {
    for (const item of bookingData.lineItems) {
      // Lookup the true plan price from the server-side mockServices
      const service = mockServices.find(s => s.category === item.serviceCategory);
      const plan = service?.pricingPlans.find(p => p.id === item.planId);
      if (!plan) {
        return { success: false, error: `Invalid service plan: ${item.planName}` };
      }
      const truePrice = plan.price;

      calculatedSubtotal += truePrice * item.quantity;

      // Assign a proper backend-side unique ID
      const dbLineItemId = typeof crypto !== 'undefined' && crypto.randomUUID 
        ? crypto.randomUUID() 
        : `item_${item.planId}_${Math.random().toString(36).substring(2, 9)}`;

      recomputedLineItems.push({
        id: dbLineItemId,
        serviceCategory: item.serviceCategory,
        subCategory: item.subCategory,
        planId: item.planId,
        planName: item.planName,
        price: truePrice, // Overwrite with server-verified price
        quantity: item.quantity,
        duration: item.duration,
        status: item.status || 'pending',
        assignedWorkerId: item.assignedWorkerId
      });
    }
  } else {
    // Legacy fallback: single service category booking
    const service = mockServices.find(s => s.category === bookingData.serviceCategory);
    const defaultPrice = service?.startingPrice || 299;
    calculatedSubtotal = defaultPrice;
  }

  const calculatedTax = 0; // Configurable tax rate
  const calculatedGrandTotal = calculatedSubtotal + calculatedTax;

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
        
        // Structured cart-booking fields
        line_items: recomputedLineItems,
        subtotal: calculatedSubtotal,
        tax: calculatedTax,
        grand_total: calculatedGrandTotal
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
