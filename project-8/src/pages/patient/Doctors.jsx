import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import PageHeader from "../../components/PageHeader";
import BookingModal from "../../components/BookingModal";

export default function Doctors() {
  const { currentUser } = useAuth();
  const { doctors, bookAppointment } = useData();
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");

  const filtered = doctors.filter((d) =>
    `${d.name} ${d.specialty}`.toLowerCase().includes(query.toLowerCase()),
  );

  function handleBook({ date, reason }) {
    bookAppointment({
      patientName: currentUser.name,
      patientEmail: currentUser.email,
      doctorId: selected.id,
      date,
      reason,
    });
    setSelected(null);
    setToast("Appointment requested. Awaiting doctor approval.");
    setTimeout(() => setToast(""), 3000);
  }

  return (
    <>
      <PageHeader
        title="Find a doctor"
        subtitle="Choose a specialist and request an appointment."
        action={
          <input
            type="search"
            placeholder="Search name or specialty"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-64 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/30"
          />
        }
      />

      {toast && (
        <p className="mb-4 rounded-lg bg-emerald-50 px-4 py-2 text-sm text-emerald-700">{toast}</p>
      )}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((d) => (
          <div key={d.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-lg font-semibold text-green-700">
                {d.name.replace("Dr. ", "").charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-slate-900">{d.name}</p>
                <p className="text-sm text-slate-500">{d.specialty}</p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <p className="text-sm text-slate-500">
                Fee <span className="font-semibold text-slate-900">₹{d.fee}</span>
              </p>
              <button
                onClick={() => setSelected(d)}
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
              >
                Book
              </button>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <BookingModal doctor={selected} onClose={() => setSelected(null)} onSubmit={handleBook} />
      )}
    </>
  );
}
