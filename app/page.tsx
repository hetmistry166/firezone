
"use client";

import { motion } from "framer-motion";
import { Gamepad2, Zap, Trophy, ArrowRight } from "lucide-react";

export default function Home() {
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
    </main>
  );
}
