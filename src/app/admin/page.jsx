"use client";

import React from "react";
import Link from "next/link";

const Admin = () => {
  const stats = [
    {
      title: "Total Users",
      value: "1,248",
      change: "+12.5%",
      icon: "👥",
    },
    {
      title: "Total Bookings",
      value: "856",
      change: "+8.2%",
      icon: "🧳",
    },
    {
      title: "Destinations",
      value: "124",
      change: "+5.4%",
      icon: "🌍",
    },
    {
      title: "Revenue",
      value: "$48,920",
      change: "+14.8%",
      icon: "💰",
    },
  ];

  const bookings = [
    {
      name: "John Doe",
      destination: "Bali, Indonesia",
      date: "Sep 15, 2026",
      amount: "$1,299",
      status: "Confirmed",
    },
    {
      name: "Sarah Wilson",
      destination: "Paris, France",
      date: "Oct 02, 2026",
      amount: "$1,850",
      status: "Pending",
    },
    {
      name: "Michael Smith",
      destination: "Dubai, UAE",
      date: "Oct 10, 2026",
      amount: "$980",
      status: "Confirmed",
    },
    {
      name: "Emma Brown",
      destination: "Maldives",
      date: "Nov 05, 2026",
      amount: "$2,400",
      status: "Cancelled",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">

        {/* ================= SIDEBAR ================= */}
        <aside className="hidden min-h-screen w-64 border-r border-gray-200 bg-white lg:block">
          <div className="sticky top-0 p-6">

            {/* Logo */}
            <Link href="/" className="mb-10 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-200">
                <span className="text-xl font-bold text-white">W</span>
              </div>

              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Wander<span className="text-blue-600">lust</span>
                </h1>

                <p className="text-[8px] font-semibold tracking-[3px] text-gray-400">
                  ADMIN PANEL
                </p>
              </div>
            </Link>

            {/* Menu */}
            <nav className="space-y-2">

              <Link
                href="/admin"
                className="flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 font-semibold text-blue-600"
              >
                <span>📊</span>
                Dashboard
              </Link>

              <Link
                href="/destination"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-600 transition hover:bg-gray-50 hover:text-blue-600"
              >
                <span>🌍</span>
                Destinations
              </Link>

              <Link
                href="/mybooking"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-600 transition hover:bg-gray-50 hover:text-blue-600"
              >
                <span>🧳</span>
                Bookings
              </Link>

              <Link
                href="/users"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-600 transition hover:bg-gray-50 hover:text-blue-600"
              >
                <span>👥</span>
                Users
              </Link>

              <Link
                href="/"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-600 transition hover:bg-gray-50 hover:text-blue-600"
              >
                <span>🏠</span>
                Back to Home
              </Link>

            </nav>

            {/* Admin Profile */}
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 font-bold">
                  A
                </div>

                <div>
                  <p className="text-sm font-semibold">Admin</p>
                  <p className="text-xs text-blue-100">
                    Administrator
                  </p>
                </div>
              </div>
            </div>

          </div>
        </aside>

        {/* ================= MAIN ================= */}
        <main className="w-full flex-1 p-5 md:p-8">

          {/* Header */}
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="mb-1 text-sm font-medium text-blue-600">
                Welcome back 👋
              </p>

              <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                Admin Dashboard
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Manage your travel platform from one place.
              </p>
            </div>

            <Link
              href="/add-destination"
              className="w-fit rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 hover:shadow-xl"
            >
              + Add Destination
            </Link>
          </div>

          {/* ================= STATS ================= */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {stats.map((stat, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-start justify-between">

                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {stat.title}
                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-gray-900">
                      {stat.value}
                    </h2>

                    <p className="mt-2 text-xs font-semibold text-emerald-500">
                      ↑ {stat.change}{" "}
                      <span className="font-normal text-gray-400">
                        this month
                      </span>
                    </p>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl transition group-hover:bg-blue-600 group-hover:text-white">
                    {stat.icon}
                  </div>

                </div>
              </div>
            ))}

          </div>

          {/* ================= CONTENT ================= */}
          <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">

            {/* Recent Bookings */}
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm xl:col-span-2">

              <div className="flex items-center justify-between border-b border-gray-100 p-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Recent Bookings
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Latest customer bookings
                  </p>
                </div>

                <Link
                  href="/mybooking"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  View All →
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px]">

                  <thead>
                    <tr className="bg-gray-50 text-left text-xs uppercase tracking-wider text-gray-500">
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Destination</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">

                    {bookings.map((booking, index) => (
                      <tr
                        key={index}
                        className="transition hover:bg-gray-50"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
                              {booking.name.charAt(0)}
                            </div>

                            <span className="font-medium text-gray-800">
                              {booking.name}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-600">
                          {booking.destination}
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-500">
                          {booking.date}
                        </td>

                        <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                          {booking.amount}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              booking.status === "Confirmed"
                                ? "bg-emerald-50 text-emerald-600"
                                : booking.status === "Pending"
                                ? "bg-amber-50 text-amber-600"
                                : "bg-red-50 text-red-600"
                            }`}
                          >
                            {booking.status}
                          </span>
                        </td>

                      </tr>
                    ))}

                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

              <h2 className="text-lg font-bold text-gray-900">
                Quick Actions
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Manage your platform quickly
              </p>

              <div className="mt-6 space-y-3">

                <Link
                  href="/destination"
                  className="flex items-center gap-4 rounded-xl border border-gray-100 p-4 transition hover:border-blue-200 hover:bg-blue-50"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl">
                    🌍
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">
                      Add Destination
                    </p>

                    <p className="text-xs text-gray-500">
                      Create a new travel package
                    </p>
                  </div>
                </Link>

                <Link
                  href="/mybooking"
                  className="flex items-center gap-4 rounded-xl border border-gray-100 p-4 transition hover:border-purple-200 hover:bg-purple-50"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-xl">
                    🧳
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">
                      Manage Bookings
                    </p>

                    <p className="text-xs text-gray-500">
                      Check customer bookings
                    </p>
                  </div>
                </Link>

                <Link
                  href="/users"
                  className="flex items-center gap-4 rounded-xl border border-gray-100 p-4 transition hover:border-emerald-200 hover:bg-emerald-50"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-xl">
                    👥
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">
                      Manage Users
                    </p>

                    <p className="text-xs text-gray-500">
                      View registered users
                    </p>
                  </div>
                </Link>

              </div>
            </div>

          </div>

          {/* ================= BOTTOM ================= */}
          <div className="mt-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow-lg">

            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

              <div>
                <h2 className="text-xl font-bold">
                  Ready to grow Wanderlust? 🚀
                </h2>

                <p className="mt-1 text-sm text-blue-100">
                  Add new destinations and give your customers more
                  places to explore.
                </p>
              </div>

              <Link
                href="/destination"
                className="w-fit rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-600 transition hover:bg-blue-50"
              >
                Manage Destinations
              </Link>

            </div>

          </div>

        </main>
      </div>
    </div>
  );
};

export default Admin;