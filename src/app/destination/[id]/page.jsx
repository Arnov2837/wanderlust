import DeletDestination from "@/component/DeletDestination";
import EidetDestination from "@/component/EidetDestination";
import Link from "next/link";
import React from "react";
import {DateField, Label} from "@heroui/react";

const DescriptionDetailPage = async ({ params }) => {
  const { id } = await params;

  const res =await fetch(`http://localhost:5000/destination/${id}`,
   
  );

  const destination = await res.json();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50 px-4 py-10">

      <div className="mx-auto max-w-5xl">

        <div className="flex justify-end">
          <EidetDestination destination={destination}></EidetDestination>
          <DeletDestination destination={destination}></DeletDestination>
        </div>

        {/* Back */}
        <Link
          href="/destination"
          className="mb-5 inline-flex rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 shadow-sm transition hover:border-cyan-400 hover:text-cyan-500"
        >
          ← Destinations
        </Link>

        {/* Main Card */}
        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl">

          <div className="grid md:grid-cols-2">

            {/* Image */}
            <div className="relative h-[300px] md:h-[480px]">

              <img
                src={destination.imageUrl}
                alt={destination.destinationName}
                className="h-full w-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              {/* Category */}
              <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-gray-800 backdrop-blur">
                {destination.category}
              </span>

              {/* Title */}
              <div className="absolute bottom-5 left-5">

                <p className="text-sm text-cyan-300">
                  📍 {destination.country}
                </p>

                <h1 className="mt-1 text-3xl font-extrabold text-white">
                  {destination.destinationName}
                </h1>

              </div>

            </div>

            {/* Details */}
            <div className="flex flex-col justify-center p-6 md:p-8">

              <p className="text-xs font-bold uppercase tracking-widest text-cyan-500">
                Explore Destination
              </p>

              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                Your next adventure
              </h2>

              <p className="mt-3 line-clamp-4 text-sm leading-6 text-gray-500">
                {destination.description}
              </p>


              {/* Info */}
              <div className="mt-6 grid grid-cols-3 gap-2">

                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-[11px] text-gray-400">
                    Duration
                  </p>

                  <p className="mt-1 text-xs font-bold text-gray-800">
                    {destination.duration}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-[11px] text-gray-400">
                    Departure
                  </p>


                  <p className="mt-1 text-xs font-bold text-gray-800">
                    {destination.departureDate}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-[11px] text-gray-400">
                    Category
                  </p>

                  <p className="mt-1 text-xs font-bold text-gray-800">
                    {destination.category}
                  </p>
                </div>

              </div>


              {/* Price */}
              <div className="mt-6 flex items-center justify-between rounded-2xl bg-gradient-to-r from-cyan-50 to-blue-50 p-4">

                <div>
                  <p className="text-xs text-gray-500">
                    Starting from
                  </p>

                  <h3 className="text-2xl font-extrabold text-gray-900">
                    ${destination.price}
                  </h3>
                </div>

                <span className="text-xs text-gray-400">
                  / person
                </span>

              </div>


              {/* Button */}
              <Link
                href={`/bookdestination${destination._id}`}
                className="mt-4 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-center text-sm font-bold text-white shadow-lg shadow-cyan-100 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Book This Trip →
              </Link>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
};

export default DescriptionDetailPage;