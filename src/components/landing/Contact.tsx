"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError("Please fill in all fields.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("That email doesn't look right.");
      return;
    }

    // no backend yet, just showing a success message
    setError("");
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section id="contact" className="bg-gray-50 py-20">
      <div className="max-w-xl mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-sm font-medium text-indigo-600 mb-2">Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold">Let&apos;s work together</h2>
          <p className="text-gray-600 mt-3">Tell us about your project and we&apos;ll get back within a day.</p>
        </div>

        {sent ? (
          <div className="bg-green-50 text-green-700 p-4 rounded-lg text-center">
            Thanks! We got your message.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl border border-gray-100">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:border-indigo-500"
            />
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email address"
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:border-indigo-500"
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What do you need help with?"
              rows={4}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:border-indigo-500"
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700">
              Send message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}