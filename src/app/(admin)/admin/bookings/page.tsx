"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Search, Filter, Loader2, ChevronDown, Calendar, Clock, User, MapPin, Phone, Info, X, ExternalLink, UserPlus, CheckCircle2, Receipt, Plus, Trash2, Printer, Edit3 } from "lucide-react";
import { BookingRequest, Worker } from "@/types";
import { getAdminBookings, updateBookingStatus, rescheduleBooking, getAvailableWorkers, assignWorker, updateBookingInvoice } from "@/services/admin.service";
import { parseBookingDescription, serializeBookingDescription, printInvoice, BookingInvoice, InvoiceItem } from "@/utils/invoice";
import { mockServices } from "@/mock/services.mock";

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
  const [selectedBooking, setSelectedBooking] = useState<BookingRequest | null>(null);
  const [reschedulingBooking, setReschedulingBooking] = useState<BookingRequest | null>(null);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [timeFilter, setTimeFilter] = useState("all");
  const [availableWorkers, setAvailableWorkers] = useState<Worker[]>([]);
  const [loadingWorkers, setLoadingWorkers] = useState(false);
  const [isAssigning, setIsAssigning] = useState(false);
  const [workersMap, setWorkersMap] = useState<Record<string, string>>({});

  const [isEditingInvoice, setIsEditingInvoice] = useState(false);
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([]);
  const [newItemDesc, setNewItemDesc] = useState("");
  const [newItemPrice, setNewItemPrice] = useState("");
  const [productName, setProductName] = useState("");
  const [modelName, setModelName] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [isSavingInvoice, setIsSavingInvoice] = useState(false);

  const invoiceSubtotal = invoiceItems.reduce((acc, item) => acc + item.price, 0);
  const invoiceTax = 0; // GST is removed
  const invoiceGrandTotal = invoiceSubtotal;

  // Get base service charge details for selected booking
  const selectedService = selectedBooking
    ? mockServices.find((s) => s.category === selectedBooking.serviceCategory)
    : null;
  const baseChargeName = selectedBooking
    ? `${selectedService?.title || selectedBooking.serviceCategory.replace(/-/g, " ")} (Base Charge)`
    : "";
  const baseChargePrice = selectedService?.startingPrice || 299;
  const hasBaseCharge = invoiceItems.some((item) => item.description === baseChargeName);

  // Ad-Hoc Invoice Creator state variables
  const [showAdhocModal, setShowAdhocModal] = useState(false);
  const [adhocName, setAdhocName] = useState("");
  const [adhocPhone, setAdhocPhone] = useState("");
  const [adhocAddress, setAdhocAddress] = useState("");
  const [adhocCity, setAdhocCity] = useState("Alwar");
  const [adhocCategory, setAdhocCategory] = useState("ac-repair");
  const [adhocProduct, setAdhocProduct] = useState("");
  const [adhocModel, setAdhocModel] = useState("");
  const [adhocSerial, setAdhocSerial] = useState("");
  const [adhocDate, setAdhocDate] = useState(new Date().toISOString().split("T")[0]);
  const [adhocItems, setAdhocItems] = useState<InvoiceItem[]>([{ description: "Service Charge", price: 299, quantity: 1 }]);
  const [newAdhocDesc, setNewAdhocDesc] = useState("");
  const [newAdhocPrice, setNewAdhocPrice] = useState("");

  // Initialize invoice items when selectedBooking changes
  useEffect(() => {
    if (selectedBooking) {
      const { invoice } = parseBookingDescription(selectedBooking.problemDescription);
      if (invoice) {
        setInvoiceItems(invoice.items);
        setProductName(invoice.productName || "");
        setModelName(invoice.modelName || "");
        setSerialNumber(invoice.serialNumber || "");
        setIsEditingInvoice(false);
      } else if (selectedBooking.lineItems && selectedBooking.lineItems.length > 0) {
        // Populate from structured JSONB line items
        setInvoiceItems(selectedBooking.lineItems.map(item => ({
          description: item.planName,
          price: item.price * item.quantity,
          quantity: item.quantity
        })));
        setProductName("");
        setModelName("");
        setSerialNumber("");
        setIsEditingInvoice(false);
      } else {
        // Fallback prefill with base charge
        setInvoiceItems([{ description: baseChargeName, price: baseChargePrice, quantity: 1 }]);
        setProductName("");
        setModelName("");
        setSerialNumber("");
        setIsEditingInvoice(true); // Default to form if not generated yet
      }
    } else {
      setInvoiceItems([]);
      setProductName("");
      setModelName("");
      setSerialNumber("");
      setIsEditingInvoice(false);
    }
  }, [selectedBooking, baseChargeName, baseChargePrice]);

  useEffect(() => {
    getAdminBookings().then((res) => {
      if (res.success) setBookings(res.data || []);
      setLoading(false);
    });
    // Fetch workers for name lookup
    import("@/services/admin.service").then(m => m.getWorkers()).then((res) => {
      if (res.success && res.data) {
        const map: Record<string, string> = {};
        res.data.forEach(w => map[w.id] = w.name);
        setWorkersMap(map);
      }
    });
  }, []);

  useEffect(() => {
    if (selectedBooking) {
      setLoadingWorkers(true);
      getAvailableWorkers(selectedBooking.preferredDate, selectedBooking.preferredTime, selectedBooking.id).then((res) => {
        if (res.success) setAvailableWorkers(res.data || []);
        setLoadingWorkers(false);
      });
    }
  }, [selectedBooking]);

  const handleAssignWorker = async (workerId: string) => {
    if (!selectedBooking || !workerId) return;
    setIsAssigning(true);
    const res = await assignWorker(selectedBooking.id, workerId);
    if (res.success && res.data) {
      setBookings((prev) =>
        prev.map((b) => (b.id === selectedBooking.id ? res.data! : b))
      );
      setSelectedBooking(res.data);
    }
    setIsAssigning(false);
  };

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
    const matchDate = !dateFilter || b.preferredDate === dateFilter;
    const matchTime = timeFilter === "all" || b.preferredTime === timeFilter;
    const matchSearch =
      !search ||
      b.fullName.toLowerCase().includes(search.toLowerCase()) ||
      b.phoneNumber.includes(search) ||
      b.city.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchDate && matchTime && matchSearch;
  });

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="mb-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bookings</h1>
          <p className="text-gray-400 text-sm mt-0.5">
            Manage and track all service bookings
          </p>
        </div>
        <button
          onClick={() => {
            // Reset ad-hoc fields
            setAdhocName("");
            setAdhocPhone("");
            setAdhocAddress("");
            setAdhocCity("Alwar");
            setAdhocCategory("ac-repair");
            setAdhocProduct("");
            setAdhocModel("");
            setAdhocSerial("");
            setAdhocDate(new Date().toISOString().split("T")[0]);
            setAdhocItems([{ description: "Service Charge", price: 299, quantity: 1 }]);
            setShowAdhocModal(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center gap-1.5 w-fit active:scale-95 shrink-0"
        >
          <Receipt className="w-4 h-4" />
          Create Ad-Hoc Invoice
        </button>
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

        {/* Date Filter */}
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 bg-white"
          />
        </div>

        {/* Time Filter */}
        <div className="relative">
          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="pl-9 pr-8 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 appearance-none bg-white"
          >
            <option value="all">All Time Slots</option>
            {["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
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

        {/* Clear Filters */}
        {(dateFilter || timeFilter !== "all" || statusFilter !== "all" || search) && (
          <button
            onClick={() => {
              setDateFilter("");
              setTimeFilter("all");
              setStatusFilter("all");
              setSearch("");
            }}
            className="px-4 py-2.5 text-xs font-semibold text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
          >
            Reset
          </button>
        )}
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
                    "S.No",
                    "Customer",
                    "Service",
                    "Problem",
                    "City",
                    "Date & Time",
                    "Assigned Worker",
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
                {filtered.map((b, index) => (
                  <tr 
                    key={b.id} 
                    className="hover:bg-gray-50 transition-colors cursor-pointer group"
                    onClick={() => setSelectedBooking(b)}
                  >
                    <td className="px-4 py-4 text-gray-400 text-xs font-medium">
                      {index + 1}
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
                      {b.lineItems && b.lineItems.length > 0 ? (
                        <div className="flex flex-col gap-1">
                          {b.lineItems.map((item, idx) => (
                            <span key={item.id || idx} className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium border border-slate-200/50 w-fit truncate max-w-[150px]">
                              {item.planName} {item.quantity > 1 ? `x${item.quantity}` : ""}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="capitalize text-gray-700 text-xs">
                          {b.serviceCategory.replace(/-/g, " ")}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-gray-600 text-xs line-clamp-2 max-w-[200px]" title={parseBookingDescription(b.problemDescription).originalDescription}>
                        {parseBookingDescription(b.problemDescription).originalDescription || "No description provided"}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-gray-600">{b.city}</td>
                    <td className="px-4 py-4">
                      {b.lineItems && b.lineItems.length > 0 ? (
                        <div className="flex flex-col gap-1.5">
                          {b.lineItems.map((item, idx) => {
                            const assignedWorkerName = item.assignedWorkerId ? workersMap[item.assignedWorkerId] : null;
                            return (
                              <div key={item.id || idx} className="flex items-center gap-1.5 text-[11px]">
                                <span className="text-[10px] text-slate-400 font-bold uppercase truncate max-w-[80px]" title={item.planName}>{item.planName}:</span>
                                {assignedWorkerName ? (
                                  <span className="text-gray-700 font-semibold whitespace-nowrap bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded border border-blue-100/50">
                                    {assignedWorkerName}
                                  </span>
                                ) : (
                                  <span className="text-gray-400 italic text-[10px]">Unassigned</span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ) : b.assignedWorkerId ? (
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-[10px] text-blue-600 font-bold">
                            {workersMap[b.assignedWorkerId]?.charAt(0) || "W"}
                          </div>
                          <span className="text-gray-700 font-medium whitespace-nowrap text-xs">
                            {workersMap[b.assignedWorkerId] || "Loading..."}
                          </span>
                        </div>
                      ) : (
                        <span className="text-gray-400 italic text-xs">Unassigned</span>
                      )}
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
                          onClick={(e) => e.stopPropagation()} // Prevent modal from opening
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
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent modal from opening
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

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black/60 z-[110] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="relative h-32 bg-gradient-to-r from-blue-600 to-indigo-700 p-6 flex items-end">
              <button 
                onClick={() => setSelectedBooking(null)}
                className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold text-blue-600">
                    {selectedBooking.fullName.charAt(0)}
                  </span>
                </div>
                <div className="text-white pb-1">
                  <h3 className="text-xl font-bold leading-tight">{selectedBooking.fullName}</h3>
                  <p className="text-blue-100 text-sm flex items-center gap-1 opacity-90">
                    <span className="font-mono text-xs">{selectedBooking.id}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column: Status & Service */}
                <div className="space-y-6">
                  <section>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Current Status</label>
                    <div className="relative inline-block w-40">
                      <select
                        value={selectedBooking.status}
                        onChange={async (e) => {
                          const newStatus = e.target.value as BookingRequest["status"];
                          await handleStatusChange(selectedBooking.id, newStatus);
                          setSelectedBooking((prev) => (prev ? { ...prev, status: newStatus } : null));
                        }}
                        disabled={updatingId === selectedBooking.id}
                        className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 outline-none capitalize cursor-pointer hover:border-blue-300 disabled:opacity-50 appearance-none font-semibold text-gray-700"
                      >
                        {[
                          "pending",
                          "confirmed",
                          "in-progress",
                          "completed",
                          "cancelled",
                          "rescheduled",
                        ].map((s) => (
                          <option key={s} value={s}>
                            {s.replace("-", " ")}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  </section>

                  <section>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Service Details</label>
                    {selectedBooking.lineItems && selectedBooking.lineItems.length > 0 ? (
                      <div className="space-y-2">
                        {selectedBooking.lineItems.map((item, idx) => (
                          <div key={item.id || idx} className="flex items-center gap-3 text-gray-800 bg-slate-50 border border-slate-100 p-2.5 rounded-xl shadow-sm">
                            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                              <Info className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-xs truncate">{item.planName}</p>
                              <p className="text-[9px] text-gray-400 font-extrabold uppercase mt-0.5">
                                {item.serviceCategory.replace(/-/g, " ")} {item.quantity > 1 ? `x${item.quantity}` : ""}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 text-gray-800">
                        <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                          <Info className="w-4 h-4" />
                        </div>
                        <span className="font-semibold capitalize">{selectedBooking.serviceCategory.replace(/-/g, " ")}</span>
                      </div>
                    )}
                  </section>

                  <section>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Schedule</label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-gray-700 text-sm">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span>{new Date(selectedBooking.preferredDate).toLocaleDateString("en-IN", {
                          weekday: 'long',
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-700 text-sm">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>{selectedBooking.preferredTime}</span>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Right Column: Contact & Location & Assignment */}
                <div className="space-y-6">
                  <section className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
                    <label className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-3">
                      Worker Assignment per Item
                    </label>
                    
                    {selectedBooking.lineItems && selectedBooking.lineItems.length > 0 ? (
                      <div className="space-y-4">
                        {selectedBooking.lineItems.map((item, idx) => (
                          <div key={item.id || idx} className="space-y-1.5 bg-white p-3 rounded-xl border border-slate-100 shadow-sm animate-in fade-in slide-in-from-top-1 duration-150">
                            <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wide block truncate max-w-[200px]">{item.planName}</span>
                            <div className="relative">
                              <UserPlus className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                              <select
                                value={item.assignedWorkerId || ""}
                                disabled={loadingWorkers || isAssigning}
                                onChange={async (e) => {
                                  setIsAssigning(true);
                                  const { assignLineItemWorker } = await import("@/services/admin.service");
                                  const res = await assignLineItemWorker(selectedBooking.id, item.id, e.target.value);
                                  if (res.success && res.data) {
                                    setBookings((prev) => prev.map((b) => (b.id === selectedBooking.id ? res.data! : b)));
                                    setSelectedBooking(res.data);
                                  }
                                  setIsAssigning(false);
                                }}
                                className="w-full pl-8 pr-6 py-1.5 rounded-lg border border-gray-200 outline-none focus:border-blue-400 text-xs appearance-none bg-white disabled:opacity-50 font-medium"
                              >
                                <option value="">Select technician</option>
                                {availableWorkers.map((w) => (
                                  <option key={w.id} value={w.id}>
                                    {w.name} ({w.rating}⭐)
                                  </option>
                                ))}
                              </select>
                              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      /* Fallback legacy single worker assignment dropdown */
                      <div className="space-y-3">
                        <div className="relative">
                          <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <select
                            value={selectedBooking.assignedWorkerId || ""}
                            disabled={loadingWorkers || isAssigning}
                            onChange={(e) => handleAssignWorker(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-blue-400 text-sm appearance-none bg-white disabled:opacity-50"
                          >
                            <option value="">{loadingWorkers ? "Checking availability..." : "Select a worker"}</option>
                            {availableWorkers.map((w) => (
                              <option key={w.id} value={w.id}>
                                {w.name} ({w.rating}⭐) {w.id === selectedBooking.assignedWorkerId ? "(Currently Assigned)" : ""}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                      </div>
                    )}

                    {!loadingWorkers && availableWorkers.length === 0 && !selectedBooking.assignedWorkerId && (
                      <p className="text-[10px] text-red-500 font-medium mt-2">No available workers for this slot.</p>
                    )}
                  </section>

                  <section>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Contact Info</label>
                    <div className="flex items-center gap-3 text-gray-700 text-sm mb-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <a href={`tel:${selectedBooking.phoneNumber}`} className="hover:text-blue-600 hover:underline">{selectedBooking.phoneNumber}</a>
                    </div>
                    <div className="flex items-start gap-3 text-gray-700 text-sm">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                      <span>{selectedBooking.address}, {selectedBooking.city}</span>
                    </div>
                  </section>

                  {selectedBooking.imageUrl && (
                    <section>
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Problem Image</label>
                      <a 
                        href={selectedBooking.imageUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="group relative block aspect-video w-full rounded-xl overflow-hidden border border-gray-100 bg-gray-50"
                      >
                        <Image 
                          src={selectedBooking.imageUrl} 
                          alt="Issue" 
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <ExternalLink className="w-6 h-6 text-white" />
                        </div>
                      </a>
                    </section>
                  )}
                </div>
              </div>

              {/* Description Section */}
              <div className="mt-10 pt-8 border-t border-gray-100">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-3">Problem Description</label>
                <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 italic text-gray-700 text-sm leading-relaxed">
                  "{parseBookingDescription(selectedBooking.problemDescription).originalDescription || "No additional description provided."}"
                </div>
              </div>

              {/* Invoice Section */}
              {selectedBooking.status === "completed" && (
                <div className="mt-10 pt-8 border-t border-gray-100 animate-in fade-in slide-in-from-bottom-3 duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Receipt className="w-3.5 h-3.5 text-blue-500" />
                      Billing & Invoice
                    </label>
                    {!isEditingInvoice && (
                      <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                        Generated
                      </span>
                    )}
                  </div>

                  {isEditingInvoice ? (
                    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 shadow-sm">
                      <p className="text-xs text-gray-400 mb-4">
                        Add service charges and parts costs below. The base service fee has been prefilled automatically.
                      </p>
                      
                      {/* Items List */}
                      <div className="space-y-2 mb-4">
                        {invoiceItems.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between bg-white border border-gray-100 px-4 py-2.5 rounded-xl text-sm">
                            <span className="font-medium text-gray-700">{item.description}</span>
                            <div className="flex items-center gap-3">
                              <span className="font-semibold text-gray-900">₹{item.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                              <button
                                type="button"
                                onClick={() => setInvoiceItems(prev => prev.filter((_, i) => i !== idx))}
                                className="text-red-400 hover:text-red-600 transition-colors p-1"
                                title="Delete item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Quick-add Service Charge option */}
                      {!hasBaseCharge && selectedBooking && (
                        <div className="mb-4">
                          <button
                            type="button"
                            onClick={() => setInvoiceItems(prev => [{ description: baseChargeName, price: baseChargePrice }, ...prev])}
                            className="text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-100 hover:border-blue-200 px-3 py-1.5 rounded-xl transition-all inline-flex items-center gap-1.5 active:scale-95 shadow-sm"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Apply Base Service Charge (₹{baseChargePrice})
                          </button>
                        </div>
                      )}

                      {/* Add New Item Inputs */}
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-6 bg-blue-50/20 p-3.5 rounded-xl border border-blue-50/50">
                        <div className="sm:col-span-8">
                          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Item Description</label>
                          <input
                            type="text"
                            placeholder="e.g. Copper Pipe Replacement, Gas Top-up"
                            value={newItemDesc}
                            onChange={(e) => setNewItemDesc(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs bg-white outline-none focus:border-blue-400 text-gray-700"
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Price (₹)</label>
                          <div className="relative">
                            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-semibold">₹</span>
                            <input
                              type="number"
                              placeholder="Price"
                              value={newItemPrice}
                              onChange={(e) => setNewItemPrice(e.target.value)}
                              className="w-full pl-6 pr-3 py-2 border border-gray-200 rounded-lg text-xs bg-white outline-none focus:border-blue-400 font-semibold text-gray-700"
                            />
                          </div>
                        </div>
                        <div className="sm:col-span-1 flex items-end">
                          <button
                            type="button"
                            onClick={() => {
                              if (!newItemDesc.trim() || !newItemPrice || Number(newItemPrice) < 0) return;
                              setInvoiceItems(prev => [...prev, { description: newItemDesc.trim(), price: Number(newItemPrice) }]);
                              setNewItemDesc("");
                              setNewItemPrice("");
                            }}
                            className="w-full h-8 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors p-2 shadow-sm"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Product Details (Optional Fields) */}
                      <div className="mb-6 bg-white border border-gray-100 p-5 rounded-xl shadow-sm space-y-4">
                        <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider border-b border-gray-50 pb-2">Product Details (Optional)</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Product Name</label>
                            <input
                              type="text"
                              placeholder="e.g. Split AC, LED TV"
                              value={productName}
                              onChange={(e) => setProductName(e.target.value)}
                              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-xs bg-white outline-none focus:border-blue-400 text-gray-700 font-medium"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Model Name</label>
                            <input
                              type="text"
                              placeholder="e.g. MS-1234, LG-88"
                              value={modelName}
                              onChange={(e) => setModelName(e.target.value)}
                              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-xs bg-white outline-none focus:border-blue-400 text-gray-700 font-medium"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Serial Number</label>
                            <input
                              type="text"
                              placeholder="e.g. SN-98765432"
                              value={serialNumber}
                              onChange={(e) => setSerialNumber(e.target.value)}
                              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-xs bg-white outline-none focus:border-blue-400 text-gray-700 font-medium"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Calculations Summary */}
                      <div className="flex justify-between items-center bg-white border border-gray-100 p-4 rounded-xl mb-6 shadow-sm">
                        <div>
                          <span className="text-sm font-semibold text-gray-700">Total Amount</span>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-bold text-blue-600">₹{invoiceGrandTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                        </div>
                      </div>

                      {/* Save/Cancel Actions */}
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={async () => {
                            setIsSavingInvoice(true);
                            const invoicePayload: BookingInvoice = {
                              items: invoiceItems,
                              total: invoiceSubtotal,
                              tax: invoiceTax,
                              discount: 0,
                              grandTotal: invoiceGrandTotal,
                              generatedAt: new Date().toISOString(),
                              productName: productName.trim() || undefined,
                              modelName: modelName.trim() || undefined,
                              serialNumber: serialNumber.trim() || undefined,
                            };
                            // Map invoiceItems to lineItems for DB JSONB storage
                            const updatedLineItems = invoiceItems.map((item, index) => ({
                              id: `item_${index}_${Date.now()}`,
                              serviceCategory: selectedBooking.serviceCategory,
                              planId: `plan_${index}`,
                              planName: item.description,
                              price: item.price,
                              quantity: item.quantity || 1,
                              status: 'pending' as const
                            }));

                            const { originalDescription } = parseBookingDescription(selectedBooking.problemDescription);

                            const res = await updateBookingInvoice(
                              selectedBooking.id, 
                              originalDescription,
                              updatedLineItems,
                              invoiceSubtotal,
                              invoiceTax,
                              invoiceGrandTotal
                            );
                            if (res.success && res.data) {
                              setBookings(prev => prev.map(b => b.id === selectedBooking.id ? res.data! : b));
                              setSelectedBooking(res.data);
                              setIsEditingInvoice(false);
                            } else {
                              alert("Failed to save invoice: " + (res.error || "Unknown error"));
                            }
                            setIsSavingInvoice(false);
                          }}
                          disabled={isSavingInvoice || invoiceItems.length === 0}
                          className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-2 text-xs shadow-md shadow-blue-100"
                        >
                          {isSavingInvoice && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                          Save & Generate Invoice
                        </button>
                        {parseBookingDescription(selectedBooking.problemDescription).invoice && (
                          <button
                            type="button"
                            onClick={() => {
                              const { invoice } = parseBookingDescription(selectedBooking.problemDescription);
                              if (invoice) {
                                setInvoiceItems(invoice.items);
                                setProductName(invoice.productName || "");
                                setModelName(invoice.modelName || "");
                                setSerialNumber(invoice.serialNumber || "");
                                setIsEditingInvoice(false);
                              }
                            }}
                            className="px-4 py-2.5 border border-gray-200 text-gray-500 font-bold rounded-xl hover:bg-gray-50 transition-colors text-xs"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 shadow-sm">
                      {/* Receipt Card */}
                      <div className="border border-dashed border-gray-200 rounded-xl p-4 bg-white shadow-sm mb-5">
                        <div className="flex justify-between items-start border-b border-dashed border-gray-200 pb-3 mb-3">
                          <div>
                            <h4 className="font-bold text-gray-800 text-sm">Utility Hub</h4>
                            <p className="text-[10px] text-gray-400">Trusted Home Services</p>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] font-mono font-bold text-gray-500">INV-{selectedBooking.id.substring(0,8).toUpperCase()}</span>
                            <p className="text-[9px] text-gray-400">{new Date(parseBookingDescription(selectedBooking.problemDescription).invoice?.generatedAt || '').toLocaleDateString("en-IN")}</p>
                          </div>
                        </div>

                        {/* Optional Product Info */}
                        {(productName || modelName || serialNumber) && (
                          <div className="mb-4 text-[11px] bg-slate-50 border border-slate-100 p-2.5 rounded-lg space-y-1 text-gray-600">
                            {productName && <div><span className="font-bold text-gray-400 mr-1 uppercase text-[9px] tracking-wider">Product:</span> <span className="font-medium text-gray-800">{productName}</span></div>}
                            {modelName && <div><span className="font-bold text-gray-400 mr-1 uppercase text-[9px] tracking-wider">Model:</span> <span className="font-medium text-gray-800">{modelName}</span></div>}
                            {serialNumber && <div><span className="font-bold text-gray-400 mr-1 uppercase text-[9px] tracking-wider">Serial No:</span> <span className="font-medium text-gray-800">{serialNumber}</span></div>}
                          </div>
                        )}
                        
                        <div className="space-y-2 mb-3">
                          {invoiceItems.map((item, idx) => (
                            <div key={idx} className="flex justify-between text-xs">
                              <span className="text-gray-500">{item.description}</span>
                              <span className="font-medium text-gray-800">₹{item.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="border-t border-dashed border-gray-200 pt-3 space-y-1 text-[11px] text-gray-500">
                          <div className="flex justify-between text-sm font-bold text-blue-600 pt-1">
                            <span>Total Amount</span>
                            <span>₹{invoiceGrandTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                          </div>
                        </div>
                      </div>

                      {/* Preview Actions */}
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            const workerName = selectedBooking.assignedWorkerId ? workersMap[selectedBooking.assignedWorkerId] : undefined;
                            const { invoice: legacyInvoice } = parseBookingDescription(selectedBooking.problemDescription);
                            
                            const invoice = legacyInvoice || {
                              items: (selectedBooking.lineItems || []).map(item => ({
                                description: item.planName,
                                price: item.price * item.quantity,
                                quantity: item.quantity
                              })),
                              total: selectedBooking.subtotal || 0,
                              tax: selectedBooking.tax || 0,
                              discount: 0,
                              grandTotal: selectedBooking.grandTotal || 0,
                              generatedAt: selectedBooking.createdAt
                            };

                            if (invoice) {
                              printInvoice(selectedBooking, invoice, workerName);
                            }
                          }}
                          className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 text-xs shadow-md shadow-blue-100"
                        >
                          <Printer className="w-4 h-4" />
                          Download Invoice
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsEditingInvoice(true)}
                          className="px-4 py-2.5 border border-blue-200 text-blue-600 hover:bg-blue-50 font-bold rounded-xl transition-colors flex items-center justify-center gap-2 text-xs"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Edit Bill
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Created At Info */}
              <div className="mt-8 text-center">
                <p className="text-[10px] text-gray-300">
                  Booking created on {new Date(selectedBooking.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-gray-50 border-t border-gray-100 flex gap-4">
              <button 
                onClick={() => setSelectedBooking(null)}
                className="flex-1 px-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-700 font-bold hover:bg-gray-100 transition-colors"
              >
                Close
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedBooking(null);
                  setReschedulingBooking(selectedBooking);
                  setNewDate(selectedBooking.preferredDate);
                  setNewTime(selectedBooking.preferredTime);
                }}
                className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
              >
                <Calendar className="w-4 h-4" />
                Reschedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ad-Hoc Custom Invoice Creator Modal */}
      {showAdhocModal && (
        <div className="fixed inset-0 bg-black/60 z-[120] flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden animate-in fade-in zoom-in duration-200 my-8">
            {/* Modal Header */}
            <div className="relative h-24 bg-gradient-to-r from-blue-600 to-indigo-700 p-6 flex items-end">
              <button 
                onClick={() => setShowAdhocModal(false)}
                className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-xl font-bold text-white leading-tight flex items-center gap-2">
                <Receipt className="w-5 h-5" />
                Create Ad-Hoc Custom Invoice
              </h3>
            </div>

            {/* Modal Content */}
            <div className="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar space-y-6">
              {/* Customer Info (Optional) */}
              <section className="space-y-4">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Customer Information (Optional)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Customer Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Kumar"
                      value={adhocName}
                      onChange={(e) => setAdhocName(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-blue-400 text-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="e.g. 9876543210"
                      value={adhocPhone}
                      onChange={(e) => setAdhocPhone(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-blue-400 text-gray-700"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Address</label>
                    <input
                      type="text"
                      placeholder="e.g. 123, Scheme 2, Alwar"
                      value={adhocAddress}
                      onChange={(e) => setAdhocAddress(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-blue-400 text-gray-700"
                    />
                  </div>
                </div>
              </section>

              {/* Service & Product Info */}
              <section className="space-y-4">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Service & Product Details (Optional)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Service Category</label>
                    <select
                      value={adhocCategory}
                      onChange={(e) => setAdhocCategory(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-blue-400 text-gray-700 bg-white"
                    >
                      <option value="ac-repair">AC Repair</option>
                      <option value="refrigerator-repair">Refrigerator</option>
                      <option value="washing-machine-repair">Washing Machine</option>
                      <option value="microwave-repair">Microwave</option>
                      <option value="led-tv-repair">LED TV</option>
                      <option value="beauty-salon">Beauty Salon</option>
                      <option value="plumbing">Plumbing</option>
                      <option value="electrician">Electrician</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Invoice Date</label>
                    <input
                      type="date"
                      value={adhocDate}
                      onChange={(e) => setAdhocDate(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-blue-400 text-gray-700 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Product Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Split AC"
                      value={adhocProduct}
                      onChange={(e) => setAdhocProduct(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-blue-400 text-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Model Name</label>
                    <input
                      type="text"
                      placeholder="e.g. L-100"
                      value={adhocModel}
                      onChange={(e) => setAdhocModel(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-blue-400 text-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Serial Number</label>
                    <input
                      type="text"
                      placeholder="e.g. SN-987654"
                      value={adhocSerial}
                      onChange={(e) => setAdhocSerial(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-blue-400 text-gray-700"
                    />
                  </div>
                </div>
              </section>

              {/* Items List Builder */}
              <section className="space-y-4">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Line Items</h4>
                
                {/* List items */}
                <div className="space-y-2">
                  {adhocItems.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-gray-50 border border-gray-100 px-4 py-2.5 rounded-xl text-xs">
                      <span className="font-semibold text-gray-700">{item.description}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-gray-900">₹{item.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                        <button
                          type="button"
                          onClick={() => setAdhocItems(prev => prev.filter((_, i) => i !== idx))}
                          className="text-red-400 hover:text-red-600 transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add dynamic items form */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-blue-50/20 p-3 rounded-xl border border-blue-50/50">
                  <div className="sm:col-span-8">
                    <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1">Item Description</label>
                    <input
                      type="text"
                      placeholder="e.g. Copper Wire, Condenser Repair"
                      value={newAdhocDesc}
                      onChange={(e) => setNewAdhocDesc(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs bg-white outline-none focus:border-blue-400 text-gray-700"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1">Price (₹)</label>
                    <input
                      type="number"
                      placeholder="Price"
                      value={newAdhocPrice}
                      onChange={(e) => setNewAdhocPrice(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs bg-white outline-none focus:border-blue-400 text-gray-700 font-semibold"
                    />
                  </div>
                  <div className="sm:col-span-1 flex items-end">
                    <button
                      type="button"
                      onClick={() => {
                        if (!newAdhocDesc.trim() || !newAdhocPrice || Number(newAdhocPrice) < 0) return;
                        setAdhocItems(prev => [...prev, { description: newAdhocDesc.trim(), price: Number(newAdhocPrice), quantity: 1 }]);
                        setNewAdhocDesc("");
                        setNewAdhocPrice("");
                      }}
                      className="w-full h-8 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors p-2 shadow-sm"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </section>

              {/* Grand Total */}
              <div className="flex justify-between items-center bg-gray-50 border border-gray-100 p-4 rounded-xl shadow-sm">
                <span className="text-xs font-bold text-gray-500 uppercase">Grand Total:</span>
                <span className="text-xl font-black text-blue-600">₹{adhocItems.reduce((acc, item) => acc + item.price, 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-6 bg-gray-50 border-t border-gray-100 flex gap-4">
              <button 
                onClick={() => setShowAdhocModal(false)}
                className="flex-1 px-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-700 font-bold hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button 
                disabled={adhocItems.length === 0}
                onClick={() => {
                  const mockBooking: any = {
                    id: `ADHOC-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
                    fullName: adhocName.trim() || "Valued Customer",
                    phoneNumber: adhocPhone.trim() || "N/A",
                    address: adhocAddress.trim() || "N/A",
                    city: adhocCity.trim() || "Alwar",
                    serviceCategory: adhocCategory,
                    preferredDate: adhocDate,
                    preferredTime: "N/A"
                  };

                  const mockInvoice: any = {
                    items: adhocItems,
                    total: adhocItems.reduce((acc, item) => acc + item.price, 0),
                    tax: 0,
                    discount: 0,
                    grandTotal: adhocItems.reduce((acc, item) => acc + item.price, 0),
                    generatedAt: new Date().toISOString(),
                    productName: adhocProduct.trim() || undefined,
                    modelName: adhocModel.trim() || undefined,
                    serialNumber: adhocSerial.trim() || undefined
                  };

                  printInvoice(mockBooking, mockInvoice);
                  setShowAdhocModal(false);
                }}
                className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-200 disabled:opacity-50"
              >
                <Printer className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
