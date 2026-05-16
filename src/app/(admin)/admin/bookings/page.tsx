"use client";

import { useState, useEffect } from "react";
import { Search, Filter, Loader2, ChevronDown, Calendar, Clock } from "lucide-react";
import { BookingRequest } from "@/types";
import { getAdminBookings, updateBookingStatus, rescheduleBooking } from "@/services/admin.service";

const statusColors: Record<BookingRequest["status"], string> = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  "in-progress": "bg-orange-100 text-orange-700",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  rescheduled: "bg-purple-100 text-purple-700",
};

const statuses: Array<BookingRequest["status"] | "all"> = [
  "all",
  "pending",
  "confirmed",
  "in-progress",
  "completed",
  "cancelled",
  "rescheduled",
];

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    BookingRequest["status"] | "all"
  >("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [reschedulingBooking, setReschedulingBooking] = useState<BookingRequest | null>(null);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");

  useEffect(() => {
    getAdminBookings().then((res) => {
      if (res.success) setBookings(res.data || []);
      setLoading(false);
    });
  }, []);

  const handleStatusChange = async (
    id: string,
    status: BookingRequest["status"]
  ) => {
    setUpdatingId(id);
    const res = await updateBookingStatus(id, status);
    if (res.success && res.data) {
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status } : b))
      );
    }
    setUpdatingId(null);
  };

  const handleReschedule = async () => {
    if (!reschedulingBooking || !newDate || !newTime) return;
    
    setUpdatingId(reschedulingBooking.id);
    const res = await rescheduleBooking(reschedulingBooking.id, newDate, newTime);
    
    if (res.success && res.data) {
      setBookings((prev) =>
        prev.map((b) => (b.id === reschedulingBooking.id ? res.data! : b))
      );
      setReschedulingBooking(null);
    }
    setUpdatingId(null);
  };

  const filtered = bookings.filter((b) => {
    const matchStatus = statusFilter === "all" || b.status === statusFilter;
    const matchSearch =
      !search ||
      b.fullName.toLowerCase().includes(search.toLowerCase()) ||
      b.phoneNumber.includes(search) ||
      b.city.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Bookings</h1>
        <p className="text-gray-400 text-sm mt-1">
          Manage and track all service bookings
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone, city, or booking ID..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as BookingRequest["status"] | "all")
            }
            className="pl-9 pr-8 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 appearance-none bg-white capitalize"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "All Status" : s.replace("-", " ")}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-4">
        Showing <span className="font-semibold text-gray-800">{filtered.length}</span>{" "}
        bookings
      </p>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-gray-50 text-left border-b border-gray-100">
                  {[
                    "Booking ID",
                    "Customer",
                    "Service",
                    "Problem",
                    "City",
                    "Date & Time",
                    "Status",
                    "Action",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4">
                      <span className="text-gray-500 text-xs font-mono">
                        {b.id}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-800">{b.fullName}</p>
                      <p className="text-gray-400 text-xs mt-0.5">
                        {b.phoneNumber}
                      </p>
                      <p className="text-gray-400 text-xs truncate max-w-[160px]">
                        {b.address}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <span className="capitalize text-gray-700">
                        {b.serviceCategory.replace(/-/g, " ")}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-gray-600 text-xs line-clamp-2 max-w-[200px]" title={b.problemDescription}>
                        {b.problemDescription || "No description provided"}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-gray-600">{b.city}</td>
                    <td className="px-4 py-4">
                      <p className="text-gray-700 whitespace-nowrap">
                        {new Date(b.preferredDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                      <p className="text-gray-400 text-xs mt-0.5">
                        {b.preferredTime}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                          statusColors[b.status]
                        }`}
                      >
                        {b.status.replace("-", " ")}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="relative">
                        <select
                          value={b.status}
                          onChange={(e) =>
                            handleStatusChange(
                              b.id,
                              e.target.value as BookingRequest["status"]
                            )
                          }
                          disabled={updatingId === b.id}
                          className="text-xs bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5 outline-none capitalize cursor-pointer hover:border-blue-300 disabled:opacity-50"
                        >
                          {[
                            "pending",
                            "confirmed",
                            "in-progress",
                            "completed",
                            "cancelled",
                          ].map((s) => (
                            <option key={s} value={s}>
                              {s.replace("-", " ")}
                            </option>
                          ))}
                        </select>
                        {updatingId === b.id && (
                          <Loader2 className="absolute right-1.5 top-1.5 w-3 h-3 animate-spin text-blue-600" />
                        )}
                      </div>
                      <button
                        onClick={() => {
                          setReschedulingBooking(b);
                          setNewDate(b.preferredDate);
                          setNewTime(b.preferredTime);
                        }}
                        className="mt-2 text-[10px] font-medium text-blue-600 hover:text-blue-700 underline flex items-center gap-1"
                      >
                        <Calendar className="w-3 h-3" />
                        Reschedule
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                No bookings found.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      {reschedulingBooking && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Reschedule Booking</h3>
            <p className="text-sm text-gray-500 mb-6">
              Select a new date and time for <span className="font-semibold text-gray-800">{reschedulingBooking.fullName}</span>'s booking.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">New Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-blue-400 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">New Time</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-blue-400 text-sm appearance-none bg-white"
                  >
                    <option value="">Select time slot</option>
                    {["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setReschedulingBooking(null)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleReschedule}
                disabled={!newDate || !newTime || updatingId === reschedulingBooking.id}
                className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {updatingId === reschedulingBooking.id && <Loader2 className="w-4 h-4 animate-spin" />}
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
