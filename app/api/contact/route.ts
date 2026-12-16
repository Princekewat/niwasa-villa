import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "All required fields must be filled." },
        { status: 400 }
      );
    }

    await connectDB();

    const contact = await Contact.create({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      subject: subject || "Website Enquiry",
      message: String(message).trim(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Message saved successfully!",
        contactId: contact._id,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Contact API:", error);

    return NextResponse.json(
      { error: "Unable to send message." },
      { status: 500 }
    );
  }
}