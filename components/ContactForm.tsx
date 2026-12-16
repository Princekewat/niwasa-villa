
"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    const formData = new FormData(form);

    const contact = Object.fromEntries(formData.entries());

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contact),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Message sending failed");
      }

      setSuccess(true);
      setMessage("Thank you! Your message has been sent.");
      form.reset();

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
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-field">
        <label htmlFor="contact-name">Full name</label>
        <input
          id="contact-name"
          type="text"
          name="name"
          placeholder="Enter your name"
          required
        />
      </div>

      <div className="contact-field">
        <label htmlFor="contact-email">Email address</label>
        <input
          id="contact-email"
          type="email"
          name="email"
          placeholder="you@example.com"
          required
        />
      </div>

      <div className="contact-field contact-field-full">
        <label htmlFor="contact-subject">What would you like to discuss?</label>
        <input
          id="contact-subject"
          type="text"
          name="subject"
          placeholder="Room enquiry, celebration, dining..."
        />
      </div>

      <div className="contact-field contact-field-full">
        <label htmlFor="contact-message">Your message</label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="Tell us your dates, group size or any special request..."
          rows={5}
          required
        />
      </div>

      <button type="submit" disabled={loading}>
        <span>{loading ? "Sending..." : "Send Enquiry"}</span>
        <b aria-hidden="true">→</b>
      </button>

      {message && (
        <p
          className="contact-status"
          style={{ color: success ? "#2f7356" : "#b14b45" }}
        >
          {message}
        </p>
      )}
    </form>
  );
}
