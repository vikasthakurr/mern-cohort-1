import { useState } from "react";

export default function BookingModal({ doctor, onClose, onSubmit }) {
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const today = new Date().toISOString().split("T")[0];

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ date, reason });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <h2 className="text-lg font-semibold text-slate-900">Book appointment</h2>
        <p className="mt-1 text-sm text-slate-500">
          {doctor.name} · {doctor.specialty} · ₹{doctor.fee}
        </p>

        <label className="mt-5 block text-sm font-medium text-slate-700">
          Preferred date
          <input
            type="date"
            required
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/30"
          />
        </label>

        <label className="mt-4 block text-sm font-medium text-slate-700">
          Reason for visit
          <textarea
            required
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/30"
          />
        </label>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          >
            Confirm booking
          </button>
        </div>
      </form>
    </div>
  );
}
