import { useData } from "../../context/DataContext";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import AppointmentsTable from "../../components/AppointmentsTable";

export default function AdminOverview() {
  const { doctors, appointments, getDoctorName, resetData } = useData();
  const count = (s) => appointments.filter((a) => a.status === s).length;

  return (
    <>
      <PageHeader
        title="Admin overview"
        subtitle="Clinic activity at a glance."
        action={
          <button onClick={resetData} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Reset demo data
          </button>
        }
      />
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Doctors" value={doctors.length} icon="stethoscope" />
        <StatCard label="Pending" value={count("pending")} icon="clock" tone="amber" />
        <StatCard label="Approved" value={count("approved")} icon="check" tone="emerald" />
        <StatCard label="Rejected" value={count("rejected")} icon="x" tone="rose" />
      </div>
      <h2 className="mb-3 text-lg font-semibold text-slate-900">Recent appointments</h2>
      <AppointmentsTable appointments={appointments.slice(0, 5)} getDoctorName={getDoctorName} />
    </>
  );
}
