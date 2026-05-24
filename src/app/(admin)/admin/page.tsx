"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Clock,
  CheckCircle,
  Users,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { DashboardStats, BookingRequest } from "@/types";
import { getDashboardStats, getAdminBookings } from "@/services/admin.service";

function StatCard({
  icon: Icon,
  label,
  value,
  color,
  bg,
  change,
}: {
  icon: React.ElementType;
  label: string;
  value: number | string;
  color: string;
  bg: string;
  change?: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4">
      <div
        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 ${bg}`}
      >
        <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${color}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-gray-400 text-[10px] sm:text-xs font-medium uppercase tracking-wider">{label}</p>
        <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-0.5 leading-tight">{value}</p>
        {change && (
          <p className="text-green-500 text-[10px] sm:text-xs font-medium mt-0.5">{change}</p>
        )}
      </div>
    </div>
  );
}

const statusColors: Record<BookingRequest["status"], string> = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  "in-progress": "bg-orange-100 text-orange-700",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  rescheduled: "bg-purple-100 text-purple-700",
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDashboardStats(), getAdminBookings()]).then(
      ([statsRes, bookingsRes]) => {
        if (statsRes.success) setStats(statsRes.data || null);
        if (bookingsRes.success) setBookings((bookingsRes.data || []).slice(0, 5));
        setLoading(false);
      }
    );
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center h-[calc(100vh-100px)]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={CalendarCheck}
          label="Total Bookings"
          value={stats?.totalBookings || 0}
          color="text-blue-600"
          bg="bg-blue-50"
          change="+12% this week"
        />
        <StatCard
          icon={Clock}
          label="Pending"
          value={stats?.pendingRequests || 0}
          color="text-yellow-600"
          bg="bg-yellow-50"
        />
        <StatCard
          icon={CheckCircle}
          label="Completed"
          value={stats?.completedRequests || 0}
          color="text-green-600"
          bg="bg-green-50"
        />
        <StatCard
          icon={Users}
          label="Active Workers"
          value={`${stats?.activeWorkers || 0}/${stats?.totalWorkers || 0}`}
          color="text-sky-600"
          bg="bg-sky-50"
        />
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">Recent Bookings</h2>
          <Link
            href="/admin/bookings"
            className="flex items-center gap-1.5 text-blue-600 text-sm font-medium hover:gap-2.5 transition-all"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Customer
                </th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden sm:table-cell">
                  Service
                </th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden md:table-cell">
                  City
                </th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden lg:table-cell">
                  Date
                </th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">{b.fullName}</p>
                    <p className="text-gray-400 text-xs">{b.phoneNumber}</p>
                  </td>
                  <td className="px-5 py-4 hidden sm:table-cell">
                    <span className="text-gray-600 capitalize">
                      {b.serviceCategory.replace(/-/g, " ")}
                    </span>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell text-gray-600">
                    {b.city}
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell text-gray-500 text-xs">
                    {new Date(b.preferredDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                        statusColors[b.status]
                      }`}
                    >
                      {b.status.replace("-", " ")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
