"use client";

import { useEffect, useState } from "react";
import { Users, CheckCircle, Clock, LogOut, Trash2 } from "lucide-react";

export default function AdminPage() {
 const [bookings, setBookings] = useState<any[]>([]);
 const [searchTerm, setSearchTerm] = useState("");
const [statusFilter, setStatusFilter] = useState("All");
const exportBookings = () => {
  const headers = [
    "Name",
    "Email",
    "Phone",
    "Gaming Zone",
    "Date",
    "Hours",
    "Total",
    "Status",
  ];

  const rows = filteredBookings.map((booking) => [
    booking.name,
    booking.email,
    booking.phone,
    booking.zone,
    booking.date,
    booking.hours,
    booking.total,
    booking.status,
  ]);

  const csvContent = [headers, ...rows]
    .map((row) =>
      row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
    )
    .join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "firezone-bookings.csv";
  link.click();

  URL.revokeObjectURL(url);
};
 const [checkingLogin, setCheckingLogin] = useState(true);
 const handleLogout = async () => {
  await fetch("/api/admin/logout", {
    method: "POST",
  });

  window.location.href = "/admin-login";
};
 useEffect(() => {
  const checkLogin = async () => {
    try {
      const response = await fetch("/api/admin/session");

      if (response.ok) {
        setCheckingLogin(false);
      } else {
        window.location.href = "/admin-login";
      }
    } catch {
      window.location.href = "/admin-login";
    }
  };

  checkLogin();
}, []);
 useEffect(() => {
  const loadBookings = async () => {
    try {
      const response = await fetch("/api/admin/bookings");

      if (!response.ok) {
        throw new Error("Failed to load bookings");
      }

      const result = await response.json();
      setBookings(result.bookings);
    } catch (error) {
      console.error("Error loading bookings:", error);
      alert("Could not load bookings.");
    }
  };

  loadBookings();
}, []);
const filteredBookings = bookings.filter((booking) => {
  const matchesSearch = `${booking.name} ${booking.email} ${booking.phone}`
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesStatus =
    statusFilter === "All" || booking.status === statusFilter;

  return matchesSearch && matchesStatus;
});
  const updateStatus = async (id: number, status: string) => {
  try {
    const response = await fetch("/api/admin/bookings", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, status }),
    });

    if (!response.ok) {
      throw new Error("Failed to update booking status");
    }

    setBookings((currentBookings) =>
      currentBookings.map((booking) =>
        booking.id === id ? { ...booking, status } : booking
      )
    );
  } catch (error) {
    console.error("Status update error:", error);
    alert("Could not update booking status.");
  }
};

const deleteBooking = async (id: number) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this booking?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch("/api/admin/bookings", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    if (!response.ok) {
      throw new Error("Failed to delete booking");
    }

    setBookings((currentBookings) =>
      currentBookings.filter((booking) => booking.id !== id)
    );

  } catch (error) {
    console.error("Delete booking error:", error);
    alert("Could not delete booking.");
  }
};
if (checkingLogin) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black text-xl font-bold text-red-500">
      Verifying Admin Login...
    </div>
  );
}
  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-bold tracking-[0.3em] text-red-500">
              FIREZONE CONTROL CENTER
            </p>
            <h1 className="mt-2 text-4xl font-black">
              ADMIN <span className="text-red-600">DASHBOARD</span>
            </h1>
          </div>

         <button
  onClick={handleLogout}
  className="flex items-center gap-2 rounded-xl border border-red-600 bg-red-600 px-5 py-3 font-bold text-white transition hover:bg-red-700"
>
  <LogOut size={18} />
  Logout
</button>
        </div>

        <div className="mb-10 grid gap-5 md:grid-cols-3">

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
            <Users className="mb-4 text-red-500" size={30} />
            <p className="text-zinc-400">Total Bookings</p>
            <h2 className="mt-2 text-4xl font-black">{bookings.length}</h2>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
            <Clock className="mb-4 text-yellow-500" size={30} />
            <p className="text-zinc-400">Pending Bookings</p>
            <h2 className="mt-2 text-4xl font-black">
              {bookings.filter((b) => b.status === "Pending").length}
            </h2>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
            <CheckCircle className="mb-4 text-green-500" size={30} />
            <p className="text-zinc-400">Confirmed Bookings</p>
            <h2 className="mt-2 text-4xl font-black">
              {bookings.filter((b) => b.status === "Confirmed").length}
            </h2>
          </div>

        </div>

        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
          <div className="border-b border-zinc-800 p-6">
            <h2 className="text-2xl font-bold">Customer Bookings</h2>
            <button
  onClick={exportBookings}
  className="mb-4 rounded-xl bg-red-600 px-5 py-3 font-bold text-white transition hover:bg-red-700"
>
  Export Bookings (CSV)
</button>
            <input
              type="text"
              placeholder="Search by name, email or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="mt-4 w-full rounded-xl border border-zinc-700 bg-black p-3 text-white outline-none focus:border-red-500"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="mt-3 w-full rounded-xl border border-zinc-700 bg-black p-3 text-white"
            >
              <option value="All">All Bookings</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
            </select>
            <p className="mt-1 text-sm text-zinc-400">
              View and manage gaming reservations.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-225 text-left">
              <thead className="bg-zinc-950 text-sm text-zinc-400">
  <tr>
    <th className="p-4">Booking ID</th>
    <th className="p-4">Customer</th>
    <th className="p-4">Gaming Zone</th>
    <th className="p-4">Date</th>
    <th className="p-4">Total</th>
    <th className="p-4">Status</th>
    <th className="p-4">Manage</th>
  </tr>
</thead>

              <tbody>
               {filteredBookings.map((booking) => (
                  <tr key={booking.id} className="border-t border-zinc-800">
                    <td className="p-4">
                      <p className="font-bold text-red-500">#{booking.id}</p>
                    </td>
                    <td className="p-4">
                      <p className="font-bold">{booking.name}</p>
                      <p className="text-xs text-zinc-400">{booking.email}</p>
                      <p className="text-xs text-zinc-400">{booking.phone}</p>
                    </td>

                    <td className="p-4">
                      {booking.zone}
                      <p className="text-xs text-zinc-400">
                        {booking.hours} hours
                      </p>
                    </td>

                    <td className="p-4">{booking.date}</td>

                    <td className="p-4 font-bold text-red-500">
                      ₹{booking.total}
                    </td>

                    <td className="p-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                        booking.status === "Confirmed"
                          ? "bg-green-500/10 text-green-400"
                          : booking.status === "Completed"
                          ? "bg-blue-500/10 text-blue-400"
                          : "bg-yellow-500/10 text-yellow-400"
                      }`}>
                        {booking.status}
                      </span>
                    </td>

                   <td className="p-4">
  <div className="flex flex-col gap-2">
    <select
      value={booking.status}
      onChange={(e) =>
        updateStatus(booking.id, e.target.value)
      }
      className="rounded-lg border border-zinc-700 bg-black p-2 text-sm text-white"
    >
      <option value="Pending">Pending</option>
      <option value="Confirmed">Confirmed</option>
      <option value="Completed">Completed</option>
    </select>

    <button
      onClick={() => deleteBooking(booking.id)}
      className="rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white hover:bg-red-700"
    >
      Delete Booking
    </button>
  </div>
</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </main>
  );
}