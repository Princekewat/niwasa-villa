import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Please submit a valid enquiry." },
        { status: 400 }
      );
    }

    if (typeof body !== "object" || body === null) {
      return NextResponse.json(
        { error: "Please submit a valid enquiry." },
        { status: 400 }
      );
    }

    const { name, email, subject, message } =
      body as Record<string, unknown>;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "All required fields must be filled." },
        { status: 400 }
      );
    }

    await connectDB();

    const contact = await Contact.create({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      subject: typeof subject === "string" && subject.trim()
        ? subject.trim()
        : "Website Enquiry",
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
      { error: "The enquiry service is temporarily unavailable." },
      { status: 503 }
    );
  }
}