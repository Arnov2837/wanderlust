import Link from "next/link";

const NotFound = () => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-950 px-5 py-20">

      {/* Background Glow */}
      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-2xl text-center">

        {/* Icon */}
        <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-[28px] border border-white/10 bg-white/10 text-5xl shadow-2xl backdrop-blur-xl">
          🧭
        </div>

        {/* Small Text */}
        <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-cyan-400">
          Lost on the journey?
        </p>

        {/* Main Heading */}
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
          Oops! This place
          <br />
          <span className="text-cyan-400">isn't on our map.</span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-gray-300 md:text-base">
          Looks like you've taken a little detour. The destination you're
          looking for may have moved, disappeared, or never existed.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">

          <Link
            href="/"
            className="rounded-xl bg-cyan-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-1 hover:bg-cyan-400"
          >
            ← Back to Home
          </Link>

          <Link
            href="/destination"
            className="rounded-xl border border-white/15 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/20"
          >
            Explore Destinations
          </Link>

        </div>

        {/* Divider */}
        <div className="mx-auto mt-14 h-px max-w-xs bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* Brand */}
        <div className="mt-7">

          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-white"
          >
            Wander<span className="text-cyan-400">lust</span>
          </Link>

          <p className="mt-1 text-[10px] font-medium tracking-[4px] text-gray-500">
            EXPLORE • DREAM • TRAVEL
          </p>

        </div>

      </div>
    </div>
  );
};

export default NotFound;