"use client";
import { useState, type FormEvent } from "react";
import { site } from "@/content/site";
export function ContactForm() {
  const [success, setSuccess] = useState(false);
  const [draft, setDraft] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hello Amazing Weddings,\n\nMy name is ${data.get("name")}.\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nCelebration: ${data.get("event")}\nEvent date: ${data.get("date") || "To be decided"}\n\n${data.get("message")}`;
    setDraft(
      `mailto:${site.email}?subject=${encodeURIComponent("Let’s plan our celebration")}&body=${encodeURIComponent(message)}`,
    );
    setSuccess(true);
  }
  return (
    <div className="form-panel">
      {success ? (
        <div role="status" className="form-success">
          <span aria-hidden="true">✧</span>
          <h2>Your enquiry is ready.</h2>
          <p>
            Your details have been prepared on this page. Nothing has been sent
            or saved to a server. Open your email app below to review and send
            your enquiry.
          </p>
          <a className="button" href={draft}>
            Open email draft <span aria-hidden="true">↗</span>
          </a>
          <button className="text-link" onClick={() => setSuccess(false)}>
            Edit my details
          </button>
        </div>
      ) : null}
      <form onSubmit={submit} hidden={success}>
        <EyebrowText />
        <h2>Tell us your story.</h2>
        <div className="form-grid">
          <label>
            Your name <span>*</span>
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="How should we call you?"
              pattern=".*\S.*"
            />
          </label>
          <label>
            Email address <span>*</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={200}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Phone number <span>*</span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              pattern="[+0-9 \(\)\-]{7,20}"
              title="Enter a phone number with 7 to 20 digits, spaces, brackets or a plus sign."
              placeholder="+91"
            />
          </label>
          <label>
            Your celebration <span>*</span>
            <select name="event" required defaultValue="">
              <option value="" disabled>
                Select an event
              </option>
              {[
                "Wedding",
                "Engagement",
                "Destination wedding",
                "Baby shower",
                "Birthday",
                "Housewarming",
                "Other celebration",
              ].map((e) => (
                <option key={e}>{e}</option>
              ))}
            </select>
          </label>
          <label className="full">
            Event date, if you have one
            <input name="date" type="date" />
          </label>
          <label className="full">
            What are you imagining? <span>*</span>
            <textarea
              name="message"
              rows={4}
              required
              minLength={10}
              maxLength={3000}
              placeholder="A little about your plans, location, guests and everything you’re dreaming of…"
            />
          </label>
        </div>
        <p className="form-note">
          * Required fields. This form prepares an email draft for you to send.
          Your details are not stored on a server.
        </p>
        <button className="button" type="submit">
          Prepare my enquiry <span aria-hidden="true">↗</span>
        </button>
      </form>
    </div>
  );
}
function EyebrowText() {
  return <p className="eyebrow">A BEAUTIFUL BEGINNING</p>;
}
