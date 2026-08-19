"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const BookDestination = () => {
  const { id } = useParams();

  // Logged in user
  const { data: session } = authClient.useSession();

  // Destination data
  const [destination, setDestination] = useState(null);

  // User শুধু এই date-টাই change করতে পারবে
  const [departureDate, setDepartureDate] = useState("");

  // Booking loading
  const [booking, setBooking] = useState(false);

  // ================= GET DESTINATION =================
  useEffect(() => {
    const getDestination = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/destination/${id}`
        );

        if (!res.ok) {
          throw new Error("Destination not found");
        }

        const data = await res.json();

        console.log("Destination:", data);

        setDestination(data);
      } catch (error) {
        console.log("Destination error:", error);
      }
    };

    if (id) {
      getDestination();
    }
  }, [id]);

  // ================= BOOKING =================
  const handleBooking = async () => {
    if (!departureDate) {
      alert("Please select departure date");
      return;
    }

    if (!session?.user) {
      alert("Please login first");
      return;
    }

    if (!destination) {
      alert("Destination data not found");
      return;
    }

    const bookingData = {
      destinationId: destination._id,
      country: destination.country,
      category: destination.category,
      price: destination.price,
      duration: destination.duration,
      imageUrl: destination.imageUrl,

      userId: session.user.id,
      userName: session.user.name,
      userEmail: session.user.email,

      departureDate: departureDate,
    };

    console.log("Booking Data:", bookingData);

    try {
      setBooking(true);

      const res = await fetch(
        "http://localhost:5000/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bookingData),
        }
      );

      const data = await res.json();

      console.log("Booking Result:", data);

      if (res.ok) {
        alert("Booking successful!");
        setDepartureDate("");
      } else {
        alert("Booking failed!");
      }
    } catch (error) {
      console.log("Booking error:", error);
      alert("Something went wrong!");
    } finally {
      setBooking(false);
    }
  };

  // ================= LOADING =================
  if (!destination) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>

          <p className="text-sm font-medium text-gray-500">
            Loading destination...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">

        {/* ================= HEADER ================= */}
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Wanderlust
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Book Your Destination
          </h1>

          <p className="mt-2 text-gray-500">
            Choose your departure date to complete your booking.
          </p>
        </div>

        {/* ================= MAIN CARD ================= */}
        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl">

          <div className="grid lg:grid-cols-2">

            {/* ================= DESTINATION ================= */}
            <div className="relative min-h-[420px]">

              <img
                src={destination.imageUrl}
                alt={destination.country}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 text-white">

                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                  {destination.category}
                </span>

                <h2 className="mt-4 text-3xl font-bold">
                  {destination.country}
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-200">
                  {destination.description}
                </p>

                <div className="mt-5 flex gap-8">

                  {/* Duration */}
                  <div>
                    <p className="text-xs text-gray-300">
                      Duration
                    </p>

                    <p className="font-semibold">
                      {destination.duration}
                    </p>
                  </div>

                  {/* Price */}
                  <div>
                    <p className="text-xs text-gray-300">
                      Price
                    </p>

                    <p className="text-xl font-bold">
                      ${destination.price}
                    </p>
                  </div>

                </div>
              </div>
            </div>

            {/* ================= BOOKING ================= */}
            <div className="p-7 md:p-10">

              <div className="mb-7">
                <h2 className="text-xl font-bold text-gray-900">
                  Booking Information
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Your account information is automatically selected.
                </p>
              </div>

              {/* ================= USER INFORMATION ================= */}
              <div className="space-y-4">

                {/* Name */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Name
                  </label>

                  <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-600">
                    {session?.user?.name || "User"}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email
                  </label>

                  <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-600">
                    {session?.user?.email || "No email"}
                  </div>
                </div>

              </div>

              {/* ================= DEPARTURE DATE ================= */}
              <div className="mt-6">

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Departure Date
                </label>

                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) =>
                    setDepartureDate(e.target.value)
                  }
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />

                <p className="mt-2 text-xs text-gray-400">
                  You can change only your departure date.
                </p>

              </div>

              {/* ================= SUMMARY ================= */}
              <div className="mt-7 rounded-2xl bg-slate-50 p-5">

                {/* Destination */}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">
                    Destination
                  </span>

                  <span className="font-semibold text-gray-800">
                    {destination.country}
                  </span>
                </div>

                {/* Duration */}
                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-gray-500">
                    Duration
                  </span>

                  <span className="font-semibold text-gray-800">
                    {destination.duration}
                  </span>
                </div>

                <div className="my-4 h-px bg-gray-200" />

                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900">
                    Total Price
                  </span>

                  <span className="text-2xl font-bold text-blue-600">
                    ${destination.price}
                  </span>
                </div>

              </div>

              {/* ================= BOOK BUTTON ================= */}
              <button
                type="button"
                onClick={handleBooking}
                disabled={booking}
                className="mt-6 w-full rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {booking
                  ? "Booking..."
                  : "Confirm Booking →"}
              </button>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDestination;