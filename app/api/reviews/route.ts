import { connection, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Review from "@/models/Review";

export const runtime = "nodejs";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function GET() {
  try {
    await connection();
    await connectDB();
    const reviews = await Review.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .select("name rating message createdAt")
      .lean();

    return NextResponse.json({
      reviews: reviews.map((review) => ({
        id: review._id.toString(),
        name: review.name,
        rating: review.rating,
        message: review.message,
        createdAt: review.createdAt,
      })),
    });
  } catch (error) {
    console.error("Reviews API:", error);
    return NextResponse.json(
      { error: "Reviews are temporarily unavailable." },
      { status: 503 }
    );
  }
}

export async function POST(req: Request) {
  let body: unknown;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Please submit a valid review." },
      { status: 400 }
    );
  }

  if (!isRecord(body)) {
    return NextResponse.json(
      { error: "Please submit a valid review." },
      { status: 400 }
    );
  }

  const { name, rating, message } = body;
  const trimmedName = typeof name === "string" ? name.trim() : "";
  const trimmedMessage = typeof message === "string" ? message.trim() : "";

  if (
    trimmedName.length < 2 ||
    trimmedName.length > 80 ||
    typeof rating !== "number" ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5 ||
    trimmedMessage.length < 10 ||
    trimmedMessage.length > 1200
  ) {
    return NextResponse.json(
      {
        error:
          "Enter your name, choose 1–5 stars, and write 10–1,200 characters.",
      },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const review = await Review.create({
      name: trimmedName,
      rating,
      message: trimmedMessage,
    });

    return NextResponse.json(
      {
        review: {
          id: review._id.toString(),
          name: review.name,
          rating: review.rating,
          message: review.message,
          createdAt: review.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Reviews API:", error);
    return NextResponse.json(
      { error: "Reviews are temporarily unavailable. Please try again." },
      { status: 503 }
    );
  }
}
