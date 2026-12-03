import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, phone, zone, date, hours } = body;
    const dateParts = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).formatToParts(new Date());

const today = `${dateParts.find((p) => p.type === "year")?.value}-${dateParts.find((p) => p.type === "month")?.value}-${dateParts.find((p) => p.type === "day")?.value}`;

const isValidDate =
  /^\d{4}-\d{2}-\d{2}$/.test(date) &&
  !Number.isNaN(Date.parse(`${date}T00:00:00Z`)) &&
  new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) === date;
const selectedDate = new Date(`${date}T00:00:00Z`);

if (!isValidDate || date < today) {
  return NextResponse.json(
    { message: "Please select a valid future booking date." },
    { status: 400 }
  );
}

if (
  !date ||
  Number.isNaN(selectedDate.getTime()) ||
  selectedDate.toISOString().slice(0, 10) !== date ||
  date < today
) {
  return NextResponse.json(
    { message: "Please select a valid future booking date." },
    { status: 400 }
  );
}

 

    const prices: Record<string, number> = {
      "PC Gaming": 100,
      "PlayStation": 150,
      "VIP Gaming": 250,
    };

    if (
      !name?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !date ||
      !prices[zone] ||
      !Number.isInteger(hours) ||
      hours < 1 ||
      hours > 5
    ) {
      return NextResponse.json(
        { message: "Please enter valid booking details." },
        { status: 400 }
      );
    }

    const total = prices[zone] * hours;

    const { data, error } = await supabaseAdmin
      .from("bookings")
      .insert([
        {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          zone,
          date,
          hours,
          total,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Booking error:", error);
      console.error("Full Supabase error:", JSON.stringify(error, null, 2));

      return NextResponse.json(
        { message: "Could not save booking." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Booking saved successfully!", booking: data },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { message: "Something went wrong." },
      { status: 500 }
    );
  }
}