import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import AppointmentsTable from "../../components/AppointmentsTable";

export default function DoctorAppointments() {
  const { currentUser } = useAuth();
  const { appointments, getDoctorName, setStatus } = useData();
  const mine = appointments.filter((a) => a.doctorId === currentUser.doctorId);
  const count = (s) => mine.filter((a) => a.status === s).length;

  return (
    <>
      <PageHeader title="Appointment requests" subtitle="Review and respond to patient requests." />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Pending" value={count("pending")} icon="clock" tone="amber" />
        <StatCard label="Approved" value={count("approved")} icon="check" tone="emerald" />
        <StatCard label="Rejected" value={count("rejected")} icon="x" tone="rose" />
      </div>
      <AppointmentsTable
        appointments={mine}
        getDoctorName={getDoctorName}
        columns={["patient"]}
        renderActions={(a) =>
          a.status === "pending" ? (
            <div className="flex justify-end gap-2">
              <button onClick={() => setStatus(a.id, "approved")} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700">
                Approve
              </button>
              <button onClick={() => setStatus(a.id, "rejected")} className="rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-rose-600 ring-1 ring-rose-200 hover:bg-rose-50">
                Reject
              </button>
            </div>
          ) : (
            <span className="text-xs text-slate-400">Reviewed</span>
          )
        }
      />
    </>
  );
}
