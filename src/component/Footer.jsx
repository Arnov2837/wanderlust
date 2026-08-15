"use client";

import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#0b0f19] text-gray-400">

      {/* ================= TOP CTA ================= */}
      <div className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">

        <div className="flex flex-col gap-8 rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-10 md:flex-row md:items-center md:justify-between md:px-12">

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-100">
              Start your journey
            </p>

            <h2 className="max-w-xl text-3xl font-bold leading-tight text-white md:text-4xl">
              Ready to explore the world?
            </h2>

            <p className="mt-3 max-w-lg text-sm text-blue-50">
              Discover amazing destinations and create unforgettable
              travel experiences with Wanderlust.
            </p>
          </div>

          <Link
            href="/destination"
            className="w-fit rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-600 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            Explore Destinations →
          </Link>

        </div>


        {/* ================= MAIN FOOTER ================= */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-5">

          {/* Brand */}
          <div className="lg:col-span-2">

            <Link href="/" className="inline-block">
              <h1 className="text-3xl font-bold tracking-tight text-white">
                Wander<span className="text-blue-500">lust</span>
              </h1>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-500">
              Your trusted companion for discovering beautiful places,
              unforgettable experiences, and journeys worth remembering.
            </p>

            {/* Social */}
            <div className="mt-7 flex items-center gap-3">

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-800 text-sm font-semibold text-gray-400 transition duration-300 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                X
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-800 text-sm font-semibold text-gray-400 transition duration-300 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                in
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-800 text-sm font-semibold text-gray-400 transition duration-300 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                ◎
              </a>

            </div>

          </div>


          {/* Explore */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
              Explore
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  href="/"
                  className="transition hover:text-blue-400"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/destination"
                  className="transition hover:text-blue-400"
                >
                  Destinations
                </Link>
              </li>

              <li>
                <Link
                  href="/mybooking"
                  className="transition hover:text-blue-400"
                >
                  My Booking
                </Link>
              </li>

              <li>
                <Link
                  href="/profile"
                  className="transition hover:text-blue-400"
                >
                  My Profile
                </Link>
              </li>
            </ul>
          </div>


          {/* Support */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
              Support
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  href="/help"
                  className="transition hover:text-blue-400"
                >
                  Help Center
                </Link>
              </li>

              <li>
                <Link
                  href="/terms"
                  className="transition hover:text-blue-400"
                >
                  Terms of Service
                </Link>
              </li>

              <li>
                <Link
                  href="/privacy"
                  className="transition hover:text-blue-400"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-blue-400"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>


          {/* Newsletter */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
              Newsletter
            </h3>

            <p className="mb-5 text-sm leading-6 text-gray-500">
              Get travel inspiration and exclusive offers directly in your inbox.
            </p>

            <div className="flex overflow-hidden rounded-xl border border-gray-800 bg-[#111722] p-1 focus-within:border-blue-500">

              <input
                type="email"
                placeholder="Your email"
                className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-600"
              />

              <button className="rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-500">
                →
              </button>

            </div>

          </div>

        </div>


        {/* ================= BOTTOM ================= */}
        <div className="flex flex-col gap-4 border-t border-gray-800/80 py-7 text-sm md:flex-row md:items-center md:justify-between">

          <p className="text-gray-600">
            © 2026{" "}
            <span className="font-medium text-gray-400">
              Wanderlust
            </span>
            . All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <span className="text-gray-600">
              Made for travelers ✈️
            </span>

            <Link
              href="/privacy"
              className="transition hover:text-white"
            >
              Privacy
            </Link>

            <Link
              href="/terms"
              className="transition hover:text-white"
            >
              Terms
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;