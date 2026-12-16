import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import Contact from "@/models/Contact";
import Review from "@/models/Review";
import { isAdminRequest } from "@/lib/admin-auth";

export async function GET(request: Request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    await connectDB();
    const [bookings, contacts, reviews] = await Promise.all([
      Booking.find().sort({ createdAt: -1 }).lean(),
      Contact.find().sort({ createdAt: -1 }).lean(),
      Review.find().sort({ createdAt: -1 }).lean(),
    ]);

    return NextResponse.json({
      bookings: bookings.map((item) => ({
        ...item,
        _id: item._id.toString(),
        checkIn: item.checkIn,
        checkOut: item.checkOut,
      })),
      contacts: contacts.map((item) => ({
        ...item,
        _id: item._id.toString(),
      })),
      reviews: reviews.map((item) => ({
        ...item,
        _id: item._id.toString(),
      })),
    });
  } catch (error) {
    console.error("Admin data API:", error);
    return NextResponse.json({ error: "Unable to load admin data." }, { status: 500 });
  }
}
