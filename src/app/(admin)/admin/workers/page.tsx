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
} from "lucide-react";
import { Worker } from "@/types";
import { getWorkers } from "@/services/admin.service";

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
              <h3 className="font-bold text-gray-900">{worker.name}</h3>
              <a
                href={`tel:${worker.phone}`}
                className="flex items-center gap-1.5 text-gray-500 text-sm hover:text-blue-600 transition-colors mt-0.5"
              >
                <Phone className="w-3.5 h-3.5" />
                {worker.phone}
              </a>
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
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Workers</h1>
        <p className="text-gray-400 text-sm mt-1">Manage your field technicians</p>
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
    </div>
  );
}
