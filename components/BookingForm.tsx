
"use client";

import { useState, FormEvent } from "react";

function getNextLocalDate(date: string) {
  if (!date) return "";
  const nextDate = new Date(`${date}T00:00:00`);
  nextDate.setDate(nextDate.getDate() + 1);
  const year = nextDate.getFullYear();
  const month = String(nextDate.getMonth() + 1).padStart(2, "0");
  const day = String(nextDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function BookingForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [checkIn, setCheckIn] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const booking = Object.fromEntries(formData.entries());

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(booking),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Booking failed");
      }

      setSuccess(true);
      setMessage("Your booking request was submitted successfully!");
      form.reset();
      setCheckIn("");

    } catch (error) {
      setSuccess(false);
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h2>Book Your Stay</h2>

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        required
      />

      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        required
      />

      <select name="roomType" defaultValue="" required>
        <option value="" disabled>
          Select Room Type
        </option>
        <option value="Deluxe Room">Deluxe Room</option>
        <option value="Premium Room">Premium Room</option>
        <option value="Luxury Suite">Luxury Suite</option>
        <option value="Private Villa">Private Villa</option>
      </select>

      <label>Check-in Date</label>
      <input
        type="date"
        name="checkIn"
        value={checkIn}
        onChange={(event) => setCheckIn(event.target.value)}
        required
      />

      <label>Check-out Date</label>
      <input
        type="date"
        name="checkOut"
        min={getNextLocalDate(checkIn) || undefined}
        required
      />

      <input
        type="number"
        name="guests"
        placeholder="Number of Guests"
        min="1"
        max="20"
        defaultValue="2"
        required
      />

      <textarea
        name="message"
        placeholder="Special Requests (Optional)"
        rows={4}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Confirm Booking →"}
      </button>

      {message && (
        <p style={{ color: success ? "green" : "red" }}>
          {message}
        </p>
      )}
    </form>
  );
}
