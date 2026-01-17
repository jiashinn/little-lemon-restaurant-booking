"use client";

import { useState } from "react";
import BookingModal from "./BookingModal";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="p-4 bg-gray-200 shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="font-bold text-2xl text-[#495e57]">Little Lemon</h1>

        {/* Book Table Button */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="bg-[#f4ce14] text-white px-4 py-2 rounded hover:bg-yellow-500 transition"
          aria-label="Open booking form"
        >
          Book a Table
        </button>

        {/* Booking Modal */}
        <BookingModal isOpen={open} onClose={() => setOpen(false)} />
      </div>
    </header>
  );
}
