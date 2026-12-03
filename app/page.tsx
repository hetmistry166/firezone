
"use client";


import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const [selectedZone, setSelectedZone] = useState("PC Gaming");
  const [hours, setHours] = useState(1);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [customerName, setCustomerName] = useState("");
const [customerEmail, setCustomerEmail] = useState("");
const [customerPhone, setCustomerPhone] = useState("");
const [bookingDate, setBookingDate] = useState("");
const [hasEntered, setHasEntered] = useState(false);
const [isFiring, setIsFiring] = useState(false);

  const prices: { [key: string]: number } = {
    "PC Gaming": 100,
    "PlayStation": 150,
    "VIP Gaming": 250,
  };

  const totalPrice = prices[selectedZone] * hours;
  const confirmBooking = async () => {
  const today = new Date();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
  alert("Please enter a valid email address.");
  return;
}

if (!/^[6-9]\d{9}$/.test(customerPhone)) {
  alert("Please enter a valid 10-digit Indian mobile number.");
  return;
}
  today.setHours(0, 0, 0, 0);

  const selectedDate = new Date(`${bookingDate}T00:00:00`);

  if (
    !bookingDate ||
    Number.isNaN(selectedDate.getTime()) ||
    selectedDate < today
  ) {
    alert("Please select today or a future booking date.");
    return;
  }

  try {
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        zone: selectedZone,
        date: bookingDate,
        hours: hours,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      alert(result.message || "Booking failed.");
      return;
    }
    setBookingId(String(result.booking.id));

    setShowConfirmation(true);
  } catch {
    alert("Unable to connect to the server. Please try again.");
  }
};
const enterWebsite = () => {
  setIsFiring(true);

  setTimeout(() => {
    setHasEntered(true);
    setIsFiring(false);
  }, 1000);
};

if (!hasEntered) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(180,0,0,0.25),transparent_60%)]" />

      {isFiring && (
        <div className="absolute inset-0 z-20 animate-pulse bg-red-500/40" />
      )}

      <div className="relative z-10 text-center">
        <p className="mb-5 text-sm font-bold tracking-[0.6em] text-red-500">
          WELCOME TO
        </p>

        <h1 className="text-6xl font-black tracking-widest sm:text-8xl">
          FIRE<span className="text-red-500">ZONE</span>
        </h1>

        <p className="mt-5 text-sm tracking-[0.3em] text-zinc-400">
          PLAY WITHOUT LIMITS
        </p>

        <div className="my-12 flex justify-center">
          <div className={`h-2 w-32 rounded-full bg-red-600 shadow-[0_0_25px_#ef4444] ${isFiring ? "animate-ping" : "animate-pulse"}`} />
        </div>

        <button
          onClick={enterWebsite}
          disabled={isFiring}
          className="rounded-lg border border-red-500 bg-red-600 px-10 py-4 font-black tracking-widest shadow-[0_0_30px_rgba(239,68,68,0.4)] transition hover:scale-105 hover:bg-red-500 disabled:opacity-70"
        >
          {isFiring ? "FIRING..." : "CLICK TO ENTER"}
        </button>

        <p className="mt-6 text-xs tracking-widest text-zinc-600">
          ENTER THE GAMING ARENA
        </p>
      </div>
    </main>
  );
}

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-6">
        <h1 className="text-2xl font-black tracking-widest">
          FIRE<span className="text-red-500">ZONE</span>
        </h1>

        <div className="hidden gap-8 text-sm text-gray-400 md:flex">
          <a href="#home" className="hover:text-red-500">Home</a>
          <a href="#zones" className="hover:text-red-500">Gaming Zones</a>
          <a href="#about" className="hover:text-red-500">About</a>
          <a href="#contact" className="hover:text-red-500">Contact</a>
          <a href="/booking-status" className="hover:text-red-500">
  Check Booking
</a>
<a href="/admin-login" className="font-bold text-red-500 hover:text-red-400">
  ADMIN LOGIN
</a>
        </div>

        <a
          href="#zones"
          className="rounded-full bg-red-600 px-6 py-3 text-sm font-bold transition hover:bg-red-500"
        >
          BOOK NOW
        </a>
      </nav>

      <section
        id="home"
        className="relative flex min-h-[85vh] items-center px-8 py-20 md:px-20"
      >
       
<div
  className="absolute inset-0 bg-cover bg-center opacity-70"
  style={{
    backgroundImage: `
      linear-gradient(
        to right,
        #080808 0%,
        rgba(8,8,8,0.85) 35%,
        rgba(8,8,8,0.25) 100%
      ),
      url('https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1800&q=85')
    `,
  }}
/>
<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_50%,rgba(220,38,38,0.2),transparent_55%)]" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 max-w-3xl"
        >
          <p className="mb-6 font-bold tracking-[0.4em] text-red-500">
            WELCOME TO THE NEXT LEVEL
          </p>

          <h2 className="text-6xl font-black leading-tight md:text-8xl">
            PLAY
            <br />
            <span className="text-red-600">WITHOUT</span>
            <br />
            LIMITS.
          </h2>

          <p className="mt-7 max-w-xl text-lg leading-8 text-gray-400">
            Experience next-level gaming, powerful machines,
            competitive matches and unforgettable moments.
            Your gaming arena starts here.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#zones"
              className="flex items-center gap-3 rounded-full bg-red-600 px-8 py-4 font-bold transition hover:scale-105 hover:bg-red-500"
            >
              EXPLORE ARENA <ArrowRight size={18} />
            </a>

            <a
              href="#about"
              className="rounded-full border border-white/20 px-8 py-4 font-bold transition hover:border-red-500"
            >
              DISCOVER MORE
            </a>
          </div>
        </motion.div>

        <div className="absolute bottom-12 right-12 hidden text-right md:block">
          <p className="text-6xl font-black text-red-600">24/7</p>
          <p className="text-xs tracking-[0.3em] text-gray-400">
            GAMING ENERGY
          </p>
        </div>
      </section>

      
<section id="zones" className="px-8 py-24 md:px-20">
  <div className="mb-12">
    <p className="font-bold tracking-[0.3em] text-red-500">
      CHOOSE YOUR BATTLE
    </p>
    <h2 className="mt-3 text-4xl font-black md:text-5xl">
      ENTER THE ARENA
    </h2>
    <p className="mt-4 text-gray-400">
      Choose your setup. Enter your gaming world.
    </p>
  </div>

  <div className="grid gap-8 md:grid-cols-3">
    {[
      {
        name: "PC GAMING",
        price: "₹100",
        detail: "High-performance PCs for competitive gaming.",
        image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "PLAYSTATION",
        price: "₹150",
        detail: "Experience console gaming with your friends.",
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "VIP GAMING",
        price: "₹250",
        detail: "Enjoy a premium gaming experience.",
        image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=85",
      },
    ].map((zone) => (
      <motion.div
        key={zone.name}
        whileHover={{ y: -10 }}
        className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111] transition hover:border-red-500 hover:shadow-[0_0_30px_rgba(220,38,38,0.2)]"
      >
        <div
          className="h-56 bg-cover bg-center transition duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${zone.image})` }}
        />

        <div className="p-7">
          <h3 className="text-2xl font-black">{zone.name}</h3>

          <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
            {zone.detail}
          </p>

          <p className="mt-6 text-3xl font-black text-red-500">
            {zone.price}
            <span className="text-sm font-normal text-gray-500">
              {" "}/ hour
            </span>
          </p>

          <a
            href="#contact"
            className="mt-7 inline-flex items-center gap-2 font-bold text-white transition group-hover:text-red-500"
          >
            BOOK YOUR SLOT →
          </a>
        </div>
      </motion.div>
    ))}
  </div>
</section>

      <section id="about" className="border-y border-white/10 bg-[#101010] px-8 py-20 text-center">
        <p className="font-bold tracking-[0.3em] text-red-500">MORE THAN JUST GAMING</p>
        <h2 className="mt-5 text-4xl font-black md:text-6xl">
          YOUR GAME. YOUR RULES.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
          FIREZONE is built for gamers who want more.
          Discover your arena, challenge your friends and
          make every gaming session count.
        </p>
      </section>

      <footer id="contact" className="flex flex-col justify-between gap-4 px-8 py-10 text-sm text-gray-500 md:flex-row md:px-20">
        <p>© 2026 FIREZONE. ALL RIGHTS RESERVED.</p>
        <p className="font-bold tracking-widest text-white">BUILT FOR GAMERS.</p>
      </footer>
      {/* PREMIUM BOOKING SECTION */}
<section id="booking" className="bg-zinc-950 px-6 py-24">
  <div className="mx-auto max-w-5xl">

    <div className="mb-12 text-center">
      <p className="mb-3 font-bold tracking-[0.3em] text-red-500">
        RESERVE YOUR SPOT
      </p>
      <h2 className="text-4xl font-black text-white md:text-6xl">
        BOOK YOUR <span className="text-red-600">ARENA.</span>
      </h2>
      <p className="mt-4 text-zinc-400">
        Choose your gaming experience and get ready to play.
      </p>
    </div>

    <div className="grid gap-10 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 md:grid-cols-2 md:p-10">

      <div>
        <h3 className="mb-6 text-2xl font-bold text-white">
  Customer Details
</h3>

<div className="mb-6 space-y-4">
  <input
    type="text"
    placeholder="Full Name"
    value={customerName}
    onChange={(e) => setCustomerName(e.target.value)}
    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 p-4 text-white outline-none focus:border-red-500"
  />

  <input
    type="email"
    placeholder="Email Address"
    value={customerEmail}
    onChange={(e) => setCustomerEmail(e.target.value)}
    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 p-4 text-white outline-none focus:border-red-500"
  />

  <input
    type="tel"
    placeholder="Phone Number"
    value={customerPhone}
    onChange={(e) => setCustomerPhone(e.target.value)}
    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 p-4 text-white outline-none focus:border-red-500"
  />

  <input
    type="date"
    min={new Date().toISOString().split("T")[0]}
    value={bookingDate}
    onChange={(e) => setBookingDate(e.target.value)}
    
    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 p-4 text-white outline-none focus:border-red-500"
  />
</div>
        <h3 className="mb-6 text-2xl font-bold text-white">
          Select Your Gaming Zone
        </h3>

        <div className="space-y-4">
          {Object.entries(prices).map(([zone, price]) => (
            <button
              key={zone}
              type="button"
              onClick={() => setSelectedZone(zone)}
              className={`w-full rounded-xl border p-5 text-left transition ${
                selectedZone === zone
                  ? "border-red-600 bg-red-600/10"
                  : "border-zinc-700 bg-zinc-950 hover:border-red-500"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">{zone}</span>
                <span className="font-bold text-red-500">₹{price}/hr</span>
              </div>
            </button>
          ))}
        </div>

        <h3 className="mb-4 mt-8 text-xl font-bold text-white">
          Select Duration
        </h3>

        <select
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
          className="w-full rounded-xl border border-zinc-700 bg-zinc-950 p-4 text-white outline-none focus:border-red-500"
        >
          <option value={1}>1 Hour</option>
          <option value={2}>2 Hours</option>
          <option value={3}>3 Hours</option>
          <option value={4}>4 Hours</option>
          <option value={5}>5 Hours</option>
        </select>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-red-900/50 bg-black p-6">
        <div>
          <p className="text-sm font-bold tracking-widest text-zinc-500">
            YOUR BOOKING SUMMARY
          </p>

          <h3 className="mt-6 text-3xl font-black text-white">
            {selectedZone}
          </h3>

          <div className="mt-8 space-y-4 text-zinc-400">
            <div className="flex justify-between">
              <span>Duration</span>
              <span className="text-white">{hours} Hours</span>
            </div>

            <div className="flex justify-between">
              <span>Price per hour</span>
              <span className="text-white">₹{prices[selectedZone]}</span>
            </div>

            <div className="border-t border-zinc-800 pt-5">
              <div className="flex justify-between">
                <span className="font-bold text-white">Total Amount</span>
                <span className="text-3xl font-black text-red-500">
                  ₹{totalPrice}
                </span>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={confirmBooking}
          className="mt-10 w-full rounded-xl bg-red-600 py-4 font-black tracking-wider text-white transition hover:bg-red-700"
        >
          CONFIRM BOOKING
        </button>
      </div>
    </div>

  {showConfirmation && (
  <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/90 p-4">
    <div
      id="firezone-receipt"
      className="w-full max-w-lg rounded-2xl border border-red-600 bg-zinc-950 p-8 text-white shadow-2xl"
    >
      <div className="text-center">
        <h2 className="text-3xl font-black tracking-widest">
          FIRE<span className="text-red-500">ZONE</span>
        </h2>
        <p className="mt-2 text-xs tracking-[0.3em] text-zinc-400">
          GAMING ARENA BOOKING RECEIPT
        </p>
        <div className="my-6 border-t border-dashed border-zinc-700" />
        <p className="text-sm text-green-400">BOOKING CONFIRMED</p>
        <h3 className="mt-2 text-2xl font-black text-red-500">
          #{bookingId}
        </h3>
      </div>

      <div className="my-6 space-y-4 text-sm">
        <div className="flex justify-between gap-4">
          <span className="text-zinc-400">Customer</span>
          <span className="font-bold">{customerName}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-zinc-400">Email</span>
          <span>{customerEmail}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-zinc-400">Phone</span>
          <span>{customerPhone}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-zinc-400">Booking Date</span>
          <span>{bookingDate}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-zinc-400">Gaming Zone</span>
          <span className="font-bold">{selectedZone}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-zinc-400">Duration</span>
          <span>{hours} Hour(s)</span>
        </div>
      </div>

      <div className="border-t border-dashed border-zinc-700 pt-5">
        <div className="flex justify-between text-lg font-black">
          <span>TOTAL AMOUNT</span>
          <span className="text-2xl text-red-500">₹{totalPrice}</span>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-zinc-500">
        Thank you for choosing FIREZONE. Play without limits!
      </p>

      <div className="mt-8 flex gap-3 print:hidden">
        <button
          onClick={() => window.print()}
          className="flex-1 rounded-lg bg-red-600 py-3 font-bold hover:bg-red-500"
        >
          PRINT / SAVE PDF
        </button>
        <button
          onClick={() => setShowConfirmation(false)}
          className="flex-1 rounded-lg border border-zinc-700 py-3 font-bold hover:bg-zinc-800"
        >
          CLOSE
        </button>
      </div>
    </div>
  </div>
)}

  </div>
</section>
    </main>
  );
}
