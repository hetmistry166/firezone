import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("firezone_admin_session")?.value;
    const secret = process.env.ADMIN_SESSION_SECRET;

    if (!token || !secret) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    await jwtVerify(
      token,
      new TextEncoder().encode(secret)
    );

    const { data, error } = await supabaseAdmin
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Admin bookings error:", error);

      return NextResponse.json(
        { message: "Could not load bookings" },
        { status: 500 }
      );
    }

    return NextResponse.json({ bookings: data });
  } catch {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }
}
export async function PATCH(request: NextRequest) {
  try {
    const token = request.cookies.get("firezone_admin_session")?.value;
    const secret = process.env.ADMIN_SESSION_SECRET;

    if (!token || !secret) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    await jwtVerify(
      token,
      new TextEncoder().encode(secret)
    );

    const { id, status } = await request.json();

    if (
      !Number.isInteger(id) ||
      !["Pending", "Confirmed", "Completed"].includes(status)
    ) {
      return NextResponse.json(
        { message: "Invalid booking details" },
        { status: 400 }
      );
    }

    const { error } = await supabaseAdmin
      .from("bookings")
      .update({ status })
      .eq("id", id);

    if (error) {
      console.error("Update error:", error);

      return NextResponse.json(
        { message: "Could not update booking" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: "Booking status updated successfully",
    });
  } catch {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }
}
export async function DELETE(request: NextRequest) {
  try {
    const token = request.cookies.get("firezone_admin_session")?.value;
    const secret = process.env.ADMIN_SESSION_SECRET;

    if (!token || !secret) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    await jwtVerify(
      token,
      new TextEncoder().encode(secret)
    );

    const { id } = await request.json();

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json(
        { message: "Invalid booking ID" },
        { status: 400 }
      );
    }

    const { error } = await supabaseAdmin
      .from("bookings")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Delete error:", error);

      return NextResponse.json(
        { message: "Could not delete booking" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: "Booking deleted successfully",
    });
  } catch {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }
}