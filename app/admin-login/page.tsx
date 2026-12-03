"use client";

import { useState } from "react";
import { Gamepad2, LockKeyhole, User } from "lucide-react";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");const [error, setError] = useState("");
const [loading, setLoading] = useState(false);

const handleLogin = async () => {
  setError("");
  setLoading(true);

  try {
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (response.ok) {
      window.location.href = "/admin";
    } else {
      setError(data.message || "Login failed");
    }
  } catch {
    setError("Unable to connect to server");
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-5">
      <div className="w-full max-w-md rounded-2xl border border-red-900/50 bg-zinc-950 p-8 shadow-2xl shadow-red-950/30">

        <div className="mb-8 text-center">
          <Gamepad2 size={55} className="mx-auto text-red-600" />

          <h1 className="mt-4 text-4xl font-black text-white">
            FIRE<span className="text-red-600">ZONE</span>
          </h1>

          <p className="mt-2 text-sm tracking-widest text-zinc-500">
            ADMIN CONTROL CENTER
          </p>
        </div>

        <h2 className="mb-2 text-2xl font-bold text-white">
          Welcome Back
        </h2>

        <p className="mb-8 text-sm text-zinc-400">
          Sign in to access your admin dashboard.
        </p>

        <form className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Username
            </label>

            <div className="flex items-center rounded-xl border border-zinc-700 bg-black px-4">
              <User size={18} className="text-zinc-500" />

              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full bg-transparent p-4 text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Password
            </label>

            <div className="flex items-center rounded-xl border border-zinc-700 bg-black px-4">
              <LockKeyhole size={18} className="text-zinc-500" />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-transparent p-4 text-white outline-none"
              />
            </div>
          </div>
{error && (
  <p className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-center text-sm text-red-400">
    {error}
  </p>
)}
         <button
  type="button"
  onClick={handleLogin}
  disabled={loading}
  className="w-full rounded-xl bg-red-600 py-4 font-black tracking-widest text-white transition hover:bg-red-700 disabled:opacity-50"
>
  {loading ? "LOGGING IN..." : "ADMIN LOGIN"}
</button>
        </form>

        <p className="mt-8 text-center text-xs text-zinc-600">
          FIREZONE 2.0 · ADMIN PORTAL
        </p>

      </div>
    </main>
  );
}