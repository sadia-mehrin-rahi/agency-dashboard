"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          Pixel<span className="text-indigo-600">nest</span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 text-sm text-gray-600">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-gray-900">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <Link
          href="/dashboard"
          className="hidden md:inline-block bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Dashboard
        </Link>

        {/* only shows on mobile */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-xl"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-gray-700"
            >
              {l.label}
            </a>
          ))}
          <Link href="/dashboard" className="block text-indigo-600 font-medium">
            Dashboard →
          </Link>
        </div>
      )}
    </header>
  );
}