import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Booking from "@/models/Booking";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      fullName,
      email,
      phone,
      roomType,
      checkIn,
      checkOut,
      guests,
      message,
    } = body;

    if (
      !fullName ||
      !email ||
      !phone ||
      !roomType ||
      !checkIn ||
      !checkOut ||
      !guests
    ) {
      return NextResponse.json(
        { error: "Please fill all required fields." },
        { status: 400 }
      );
    }

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (
      isNaN(start.getTime()) ||
      isNaN(end.getTime()) ||
      start < today ||
      end <= start
    ) {
      return NextResponse.json(
        { error: "Invalid booking dates." },
        { status: 400 }
      );
    }

    if (
      !Number.isInteger(Number(guests)) ||
      Number(guests) < 1 ||
      Number(guests) > 20
    ) {
      return NextResponse.json(
        { error: "Invalid guest count." },
        { status: 400 }
      );
    }

    await connectDB();

    const booking = await Booking.create({
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      roomType,
      checkIn: start,
      checkOut: end,
      guests: Number(guests),
      message: message || "",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Booking submitted successfully!",
        bookingId: booking._id,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Booking API:", error);

    return NextResponse.json(
      { error: "The booking service is temporarily unavailable." },
      { status: 503 }
    );
  }
}