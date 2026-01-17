"use client";

import { useState } from "react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("12:00");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate time is between 10:00 and 22:00
    const [hours, minutes] = time.split(":").map(Number);
    if (hours < 10 || hours > 22 || (hours === 22 && minutes > 0)) {
      alert("Please select a time between 10:00 AM and 10:00 PM");
      return;
    }

    // Here you can handle reservation logic (API call, state update, etc.)
    alert(`Reservation confirmed for ${name} at ${time} on ${date}`);
    onClose(); // close modal after reservation
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 "
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="text-[#495357] rounded-xl shadow-xl w-full max-w-md p-6 relative bg-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl font-bold"
          aria-label="Close booking form"
        >
          ×
        </button>

        <h2 className="text-2xl font-bold mb-4 text-center">Book a Table</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-semibold" htmlFor="name">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="border p-2 rounded w-full"
              id="name"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="border p-2 rounded w-full"
              id="email"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold" htmlFor="phone">
              Phone
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="border p-2 rounded w-full"
              id="phone"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold" htmlFor="date">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="border p-2 rounded w-full"
              id="date"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold" htmlFor="time">
              Time
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              min="10:00"
              max="22:00"
              step={1800} // 30-min intervals
              required
              className="border p-2 rounded w-full"
              id="time"
            />
          </div>

          <button
            type="submit"
            className="w-full text-black bg-[#495e57] text-white py-2 rounded hover:bg-gray-500 transition"
          >
            Reserve Table
          </button>
        </form>
      </div>
    </div>
  );
}
