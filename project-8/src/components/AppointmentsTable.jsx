import StatusBadge from "./StatusBadge";
import EmptyState from "./EmptyState";

// columns: which of "patient" | "doctor" to show. renderActions(appt) is optional.
export default function AppointmentsTable({
  appointments,
  getDoctorName,
  columns = ["patient", "doctor"],
  renderActions,
}) {
  if (appointments.length === 0) {
    return <EmptyState title="No appointments found" text="Nothing to show here yet." />;
  }
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
          <tr>
            {columns.includes("patient") && <th className="px-4 py-3">Patient</th>}
            {columns.includes("doctor") && <th className="px-4 py-3">Doctor</th>}
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Reason</th>
            <th className="px-4 py-3">Status</th>
            {renderActions && <th className="px-4 py-3 text-right">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {appointments.map((a) => (
            <tr key={a.id} className="hover:bg-slate-50">
              {columns.includes("patient") && (
                <td className="px-4 py-3">
                  <p className="font-medium text-slate-900">{a.patientName}</p>
                  <p className="text-xs text-slate-500">{a.patientEmail}</p>
                </td>
              )}
              {columns.includes("doctor") && (
                <td className="px-4 py-3 text-slate-700">{getDoctorName(a.doctorId)}</td>
              )}
              <td className="whitespace-nowrap px-4 py-3 text-slate-700">{a.date}</td>
              <td className="px-4 py-3 text-slate-600">{a.reason}</td>
              <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
              {renderActions && (
                <td className="px-4 py-3 text-right">{renderActions(a)}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
