import { useState } from "react";
import { useData } from "../../context/DataContext";
import PageHeader from "../../components/PageHeader";
import AppointmentsTable from "../../components/AppointmentsTable";

const filters = ["all", "pending", "approved", "rejected"];

export default function AdminAppointments() {
  const { appointments, getDoctorName } = useData();
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? appointments : appointments.filter((a) => a.status === filter);

  return (
    <>
      <PageHeader title="All appointments" subtitle="Every booking across all doctors." />
      <div className="mb-4 flex gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize ${
              filter === f ? "bg-green-600 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <AppointmentsTable appointments={shown} getDoctorName={getDoctorName} />
    </>
  );
}
