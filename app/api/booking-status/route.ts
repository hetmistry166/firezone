
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const bookingId = searchParams.get("id");
    const phone = searchParams.get("phone");

    if (!bookingId || !/^\d+$/.test(bookingId)) {
      return NextResponse.json(
        { message: "Please enter a valid Booking ID." },
        { status: 400 }
      );
    }

    if (!phone || !/^[6-9]\d{9}$/.test(phone)) {
      return NextResponse.json(
        { message: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("bookings")
      .select("id, name, zone, date, hours, total, status")
      .eq("id", bookingId)
      .eq("phone", phone)
      .maybeSingle();

    if (error) {
      console.error("Booking lookup error:", error);

      return NextResponse.json(
        { message: "Unable to check booking right now." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { message: "Booking ID or mobile number is incorrect." },
        { status: 404 }
      );
    }

    return NextResponse.json({ booking: data });
  } catch (error) {
    console.error("Booking lookup error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
