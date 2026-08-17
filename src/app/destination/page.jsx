import Link from 'next/link';
import React from 'react';

const DestinationPage =async () => {
  const res =await fetch('http://localhost:5000/destination')
  const destination = await res.json();
  console.log("jibon a frist fatch korci",destination);
  




  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50 px-5 py-16 lg:px-8">

      {/* ================= HEADER ================= */}
      <div className="mx-auto mb-12 max-w-7xl text-center">

        <span className="rounded-full bg-cyan-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-600">
          Explore The World
        </span>

        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
          Discover Your Next{" "}
          <span className="text-cyan-500">Destination</span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
          Explore breathtaking destinations, unforgettable experiences,
          and amazing places waiting for your next adventure.
        </p>

      </div>


      {/* ================= CARDS ================= */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

        {
        destination.map((destination) => (
          <div
            key={destination._id}
            className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg shadow-gray-200/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
          >

            {/* Image */}
            <div className="relative h-64 overflow-hidden">

              <img
                src={destination.imageUrl}
                alt={destination.destinationName}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Category */}
              <div className="absolute left-4 top-4">
                <span className="rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-gray-800 shadow backdrop-blur">
                  {destination.category}
                </span>
              </div>

              {/* Price */}
              <div className="absolute bottom-4 right-4 rounded-xl bg-white px-3 py-2 shadow-lg">
                <p className="text-xs text-gray-400">
                  Starting from
                </p>

                <p className="text-lg font-bold text-gray-900">
                  ${destination.price}
                </p>
              </div>

            </div>


            {/* Content */}
            <div className="p-6">

              <div className="flex items-start justify-between gap-3">

                <div>
                  <h2 className="text-xl font-bold text-gray-900 transition group-hover:text-cyan-600">
                    {destination.destinationName}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    📍 {destination.country}
                  </p>
                </div>

                <div className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-600">
                  {destination.duration}
                </div>

              </div>


              {/* Description */}
              <p className="mt-4 line-clamp-2 text-sm leading-6 text-gray-500">
                {destination.description}
              </p>


              {/* Date */}
              <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4 text-sm text-gray-500">
                <span>📅</span>
                <span>
                  Departure: {destination.departureDate}
                </span>
              </div>


              {/* Button */}
              <Link
  href={`/destination/${destination._id}`}
  className="mt-5 block w-full rounded-xl bg-gray-900 py-3 text-center text-sm font-semibold text-white transition duration-300 hover:bg-cyan-500"
>
  View Details →
</Link>

            </div>

          </div>
        ))}

      </div>


      {/* No Data */}
      {destination.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-lg font-semibold text-gray-700">
            No destinations found.
          </p>

          <p className="mt-2 text-sm text-gray-400">
            Please add some destinations from the admin panel.
          </p>
        </div>
      )}

    </section>
  );
};

export default DestinationPage;