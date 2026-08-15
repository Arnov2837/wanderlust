"use client";

import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-xl border-b border-gray-100">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* ================= LEFT ================= */}
        <div className="flex items-center gap-1">

          <Link
            href="/"
            className="group relative px-4 py-2 text-[15px] font-medium text-gray-600 transition duration-300 hover:text-blue-600"
          >
            Home
            <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-5" />
          </Link>

          <Link
            href="/admin"
            className="group relative px-4 py-2 text-[15px] font-medium text-gray-600 transition duration-300 hover:text-blue-600"
          >
            Admin
            <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-5" />
          </Link>

          <Link
            href="/mybooking"
            className="group relative px-4 py-2 text-[15px] font-medium text-gray-600 transition duration-300 hover:text-blue-600"
          >
            My Booking
            <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-5" />
          </Link>

          <Link
            href="/add-destination"
            className="group relative px-4 py-2 text-[15px] font-medium text-gray-600 transition duration-300 hover:text-blue-600"
          >
            Add Destination
            <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-5" />
          </Link>

        </div>


        {/* ================= CENTER LOGO ================= */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2"
        >
          <div className="flex items-center gap-2.5">

            {/* Logo */}
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-md shadow-blue-200">
              <span className="text-xl text-white">W</span>
            </div>

            {/* Brand */}
            <div>
              <h1 className="text-[22px] font-bold tracking-tight text-gray-900">
                Wander<span className="text-blue-600">last</span>
              </h1>

              <p className="-mt-1 text-[8px] font-semibold tracking-[3px] text-gray-400">
                TRAVEL & EXPLORE
              </p>
            </div>

          </div>
        </Link>


        {/* ================= RIGHT ================= */}
        <div className="flex items-center gap-2">

          <Link
            href="/signin"
            className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-600 transition duration-300 hover:bg-gray-50 hover:text-gray-900"
          >
            Sign In
          </Link>

          <Link
            href="/signup"
            className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:bg-blue-600"
          >
            Sign Up
          </Link>

          <Link
            href="/profile"
            className="ml-2 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition duration-300 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.7"
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.25a7.5 7.5 0 0 1 15 0"
              />
            </svg>
          </Link>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;