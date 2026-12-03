
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Gamepad2, Crosshair, Zap } from "lucide-react";

export default function BookingStatus() {
  const [bookingId, setBookingId] = useState("");
  const [phone, setPhone] = useState("");
  const [booking, setBooking] = useState<any>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const checkBooking = async () => {
   if (!/^[6-9]\d{9}$/.test(phone)) {
  setMessage("Please enter a valid 10-digit Indian mobile number.");
  setBooking(null);
  return;
}

    setLoading(true);
    setMessage("");
    setBooking(null);

    try {
     const response = await fetch(
  `/api/booking-status?id=${encodeURIComponent(bookingId)}&phone=${encodeURIComponent(phone)}`
);
    

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Booking not found.");
        return;
      }

      setBooking(result.booking);
    } catch {
      setMessage("Unable to connect. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] px-6 py-20 text-white">

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-red-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-red-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-3xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="mb-6 flex justify-center">
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-5">
              <Gamepad2 size={42} className="text-red-500" />
            </div>
          </div>

          <p className="mb-4 text-sm font-bold tracking-[0.4em] text-red-500">
            FIREZONE GAMING ARENA
          </p>

          <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
            TRACK YOUR
            <span className="block text-red-500">BOOKING.</span>
          </h1>

          <p className="mt-5 text-zinc-400">
            Your next gaming experience is just one search away.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-14 rounded-3xl border border-white/10 bg-zinc-950/90 p-6 shadow-[0_0_50px_rgba(220,38,38,0.08)] sm:p-10"
        >
          <div className="mb-6 flex items-center gap-3">
            <Crosshair className="text-red-500" />
            <h2 className="text-xl font-black">BOOKING SEARCH</h2>
          </div>

          <label className="mb-3 block text-sm font-semibold text-zinc-400">
            ENTER YOUR BOOKING ID
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="number"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") checkBooking();
              }}
              placeholder="Example: 1"
              className="min-w-0 flex-1 rounded-xl border border-zinc-700 bg-black px-5 py-4 text-white outline-none transition focus:border-red-500 focus:shadow-[0_0_20px_rgba(239,68,68,0.15)]"
            />
            <input
  type="tel"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
  placeholder="Enter registered mobile number"
  maxLength={10}
  className="w-full rounded-xl border border-zinc-700 bg-black px-5 py-4 text-white outline-none transition focus:border-red-500 focus:shadow-[0_0_20px_rgba(239,68,68,0.15)]"
/>

            <button
              type="button"
              onClick={checkBooking}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-7 py-4 font-black transition hover:bg-red-500 disabled:opacity-50"
            >
              <Search size={18} />
              {loading ? "SEARCHING..." : "SEARCH"}
            </button>
          </div>

          {message && (
            <p className="mt-5 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
              {message}
            </p>
          )}

          {booking && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 rounded-2xl border border-red-500/30 bg-black p-6 sm:p-8"
            >
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-widest text-zinc-500">
                    BOOKING CONFIRMED
                  </p>
                  <h2 className="mt-2 text-2xl font-black text-red-500">
                    #{booking.id}
                  </h2>
                </div>

                <span
  className={`rounded-full border px-4 py-2 text-sm font-bold ${
    booking.status === "Pending"
      ? "border-yellow-500/30 bg-yellow-500/10 text-yellow-400"
      : booking.status === "Completed"
      ? "border-blue-500/30 bg-blue-500/10 text-blue-400"
      : "border-green-500/30 bg-green-500/10 text-green-400"
  }`}
>
  {booking.status}
</span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl bg-zinc-900 p-4">
                  <p className="text-xs text-zinc-500">CUSTOMER NAME</p>
                  <p className="mt-2 font-bold">{booking.name}</p>
                </div>

                <div className="rounded-xl bg-zinc-900 p-4">
                  <p className="text-xs text-zinc-500">GAMING ZONE</p>
                  <p className="mt-2 font-bold">{booking.zone}</p>
                </div>

                <div className="rounded-xl bg-zinc-900 p-4">
                  <p className="text-xs text-zinc-500">BOOKING DATE</p>
                  <p className="mt-2 font-bold">{booking.date}</p>
                </div>

                <div className="rounded-xl bg-zinc-900 p-4">
                  <p className="text-xs text-zinc-500">DURATION</p>
                  <p className="mt-2 font-bold">{booking.hours} Hours</p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl border border-red-500/20 bg-red-500/5 p-5">
                <div>
                  <p className="text-xs text-zinc-500">TOTAL AMOUNT</p>
                  <p className="mt-1 text-2xl font-black text-white">
                    ₹{booking.total}
                  </p>
                </div>
                <Zap size={32} className="text-red-500" />
              </div>
            </motion.div>
          )}
        </motion.div>

        <p className="mt-10 text-center text-xs tracking-widest text-zinc-600">
          FIREZONE © 2026 — PLAY WITHOUT LIMITS
        </p>
      </div>
    </main>
  );
}
