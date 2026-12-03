
"use client";

import { useState } from "react";

export default function BookingStatus() {
  const [bookingId, setBookingId] = useState("");
  const [booking, setBooking] = useState<any>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const checkBooking = async () => {
    if (!bookingId.trim()) {
      setMessage("Please enter your Booking ID.");
      setBooking(null);
      return;
    }

    setLoading(true);
    setMessage("");
    setBooking(null);

    try {
      const response = await fetch(
        `/api/booking-status?id=${encodeURIComponent(bookingId)}`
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
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-xl text-center">
        <h1 className="text-4xl font-black">
          CHECK YOUR <span className="text-red-500">BOOKING</span>
        </h1>

        <p className="mt-4 text-zinc-400">
          Enter your Booking ID to check your booking details.
        </p>

        <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-950 p-8">
          <label className="mb-3 block text-left text-sm text-zinc-300">
            Booking ID
          </label>

          <input
            type="number"
            value={bookingId}
            onChange={(e) => setBookingId(e.target.value)}
            placeholder="Enter your Booking ID"
            className="w-full rounded-lg border border-zinc-700 bg-black p-4 text-white outline-none focus:border-red-500"
          />

          <button
            type="button"
            onClick={checkBooking}
            disabled={loading}
            className="mt-6 w-full rounded-lg bg-red-600 py-3 font-bold hover:bg-red-500 disabled:opacity-50"
          >
            {loading ? "CHECKING..." : "CHECK BOOKING"}
          </button>

          {message && (
            <p className="mt-5 text-sm text-red-500">{message}</p>
          )}

          {booking && (
            <div className="mt-8 rounded-xl border border-zinc-700 bg-black p-6 text-left">
              <h2 className="mb-5 text-xl font-bold text-green-500">
                BOOKING FOUND!
              </h2>

              <p>Booking ID: #{booking.id}</p>
              <p className="mt-2">Name: {booking.name}</p>
              <p className="mt-2">Zone: {booking.zone}</p>
              <p className="mt-2">Date: {booking.date}</p>
              <p className="mt-2">Hours: {booking.hours}</p>
              <p className="mt-2">Total: ₹{booking.total}</p>
              <p className="mt-2">Status: {booking.status}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
