import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, phone, zone, date, hours } = body;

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