"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Star,
  Phone,
  CheckCircle,
  XCircle,
  Loader2,
  Briefcase,
  Plus,
  X,
  User,
  UserPlus,
  Hash,
  MapPin,
  CreditCard,
} from "lucide-react";
import { Worker, ServiceCategory } from "@/types";
import { getWorkers, createWorker } from "@/services/admin.service";

const categoryLabels: Record<string, string> = {
  "ac-repair": "AC Repair",
  "refrigerator-repair": "Refrigerator",
  "washing-machine-repair": "Washing Machine",
  "microwave-repair": "Microwave",
  "led-tv-repair": "LED TV",
  "beauty-salon": "Beauty",
  plumbing: "Plumbing",
  electrician: "Electrician",
  "home-cleaning": "Cleaning",
};

function WorkerCard({ worker }: { worker: Worker }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg shrink-0">
          {worker.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-gray-900">{worker.name}</h3>
                <span className="text-[10px] font-mono bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded uppercase">
                  {worker.workerId}
                </span>
              </div>
              <div className="flex flex-col gap-0.5 mt-1">
                <a
                  href={`tel:${worker.phone}`}
                  className="flex items-center gap-1.5 text-gray-500 text-xs hover:text-blue-600 transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  {worker.phone}
                </a>
                {worker.alternatePhone && (
                  <p className="flex items-center gap-1.5 text-gray-400 text-[10px]">
                    <Phone className="w-3 h-3" />
                    {worker.alternatePhone} (Alt)
                  </p>
                )}
              </div>
            </div>
            <span
              className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                worker.isAvailable
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {worker.isAvailable ? (
                <CheckCircle className="w-3 h-3" />
              ) : (
                <XCircle className="w-3 h-3" />
              )}
              {worker.isAvailable ? "Available" : "Busy"}
            </span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-semibold text-gray-800">
                {worker.rating}
              </span>
            </div>
            <div className="flex items-center gap-1 text-gray-500">
              <Briefcase className="w-3.5 h-3.5" />
              <span className="text-sm">{worker.completedJobs} jobs done</span>
            </div>
            {worker.assignedBookings.length > 0 && (
              <span className="text-xs bg-orange-50 text-orange-600 font-medium px-2 py-0.5 rounded-full">
                {worker.assignedBookings.length} active
              </span>
            )}
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {worker.categories.map((cat) => (
              <span
                key={cat}
                className="text-xs bg-blue-50 text-blue-600 font-medium px-2 py-0.5 rounded-full"
              >
                {categoryLabels[cat] || cat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminWorkersPage() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [availFilter, setAvailFilter] = useState<"all" | "available" | "busy">(
    "all"
  );
  const [showAddModal, setShowAddModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    alternatePhone: "",
    aadhaarNumber: "",
    panNumber: "",
    fullAddress: "",
    categories: [] as ServiceCategory[],
  });

  const categoriesList: ServiceCategory[] = [
    "ac-repair", "refrigerator-repair", "washing-machine-repair", 
    "microwave-repair", "led-tv-repair", "beauty-salon", 
    "plumbing", "electrician", "home-cleaning"
  ];

  const handleAddWorker = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.aadhaarNumber || !formData.fullAddress) {
      alert("Please fill all mandatory fields.");
      return;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone)) {
      alert("Phone number must be exactly 10 digits.");
      return;
    }

    if (formData.alternatePhone && !phoneRegex.test(formData.alternatePhone)) {
      alert("Alternate phone number must be exactly 10 digits.");
      return;
    }

    const aadhaarRegex = /^[0-9]{12}$/;
    if (!aadhaarRegex.test(formData.aadhaarNumber)) {
      alert("Aadhaar number must be exactly 12 digits.");
      return;
    }

    setIsSubmitting(true);
    const res = await createWorker(formData);
    if (res.success && res.data) {
      setWorkers((prev) => [res.data!, ...prev]);
      setShowAddModal(false);
      setFormData({
        name: "",
        phone: "",
        alternatePhone: "",
        aadhaarNumber: "",
        panNumber: "",
        fullAddress: "",
        categories: [],
      });
    } else {
      alert(res.error || "Failed to add worker");
    }
    setIsSubmitting(false);
  };

  const toggleCategory = (cat: ServiceCategory) => {
    setFormData(prev => ({
      ...prev,
      categories: prev.categories.includes(cat) 
        ? prev.categories.filter(c => c !== cat)
        : [...prev.categories, cat]
    }));
  };

  useEffect(() => {
    getWorkers().then((res) => {
      if (res.success) setWorkers(res.data || []);
      setLoading(false);
    });
  }, []);

  const filtered = workers.filter((w) => {
    const matchSearch =
      !search ||
      w.name.toLowerCase().includes(search.toLowerCase()) ||
      w.phone.includes(search);
    const matchAvail =
      availFilter === "all" ||
      (availFilter === "available" ? w.isAvailable : !w.isAvailable);
    return matchSearch && matchAvail;
  });

  return (
    <div className="max-w-5xl mx-auto pb-20">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Workers</h1>
          <p className="text-gray-400 text-sm mt-1">Manage your field technicians</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Worker
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Total Workers", value: workers.length, color: "text-gray-900" },
          {
            label: "Available",
            value: workers.filter((w) => w.isAvailable).length,
            color: "text-green-600",
          },
          {
            label: "Busy",
            value: workers.filter((w) => !w.isAvailable).length,
            color: "text-orange-600",
          },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center"
          >
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-gray-400 text-xs mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or phone..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 bg-white"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "available", "busy"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setAvailFilter(v)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium capitalize transition-all ${
                availFilter === v
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-blue-300"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((w) => (
            <WorkerCard key={w.id} worker={w} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-2 text-center py-12 text-gray-400">
              No workers found.
            </div>
          )}
        </div>
      )}

      {/* Add Worker Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 z-[120] flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full overflow-hidden my-auto animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-blue-600" />
                Register New Worker
              </h2>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleAddWorker} className="p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Basic Info */}
                <div className="space-y-4 sm:col-span-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Basic Details</label>
                  
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      required
                      type="text"
                      placeholder="Full Name *"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-400 text-sm transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        required
                        type="tel"
                        placeholder="Phone Number *"
                        maxLength={10}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "") })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-400 text-sm"
                      />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 opacity-50" />
                      <input
                        type="tel"
                        placeholder="Alt. Number"
                        maxLength={10}
                        value={formData.alternatePhone}
                        onChange={(e) => setFormData({ ...formData, alternatePhone: e.target.value.replace(/\D/g, "") })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-400 text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Identity Info */}
                <div className="space-y-4 sm:col-span-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Identity & Documents</label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        required
                        type="text"
                        placeholder="Aadhaar No. *"
                        maxLength={12}
                        value={formData.aadhaarNumber}
                        onChange={(e) => setFormData({ ...formData, aadhaarNumber: e.target.value.replace(/\D/g, "") })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-400 text-sm"
                      />
                    </div>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 opacity-50" />
                      <input
                        type="text"
                        placeholder="PAN Card (Optional)"
                        value={formData.panNumber}
                        onChange={(e) => setFormData({ ...formData, panNumber: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-400 text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="space-y-4 sm:col-span-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Residential Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-4 w-4 h-4 text-gray-400" />
                    <textarea
                      required
                      placeholder="Full Residential Address *"
                      value={formData.fullAddress}
                      onChange={(e) => setFormData({ ...formData, fullAddress: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-400 text-sm min-h-[80px] transition-all"
                    />
                  </div>
                </div>

                {/* Skills */}
                <div className="space-y-4 sm:col-span-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Skills & Categories</label>
                  <div className="flex flex-wrap gap-2">
                    {categoriesList.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleCategory(cat)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                          formData.categories.includes(cat)
                            ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {categoryLabels[cat] || cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-3 rounded-xl bg-gray-100 text-gray-700 font-bold text-sm hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Registering...
                    </>
                  ) : (
                    "Confirm Registration"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
