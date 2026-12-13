import { useData } from "../../context/DataContext";
import PageHeader from "../../components/PageHeader";

export default function AdminDoctors() {
  const { doctors, appointments } = useData();

  return (
    <>
      <PageHeader title="Doctors" subtitle="Registered doctors and their workload." />
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Specialty</th>
              <th className="px-4 py-3">Fee</th>
              <th className="px-4 py-3">Appointments</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {doctors.map((d) => (
              <tr key={d.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900">{d.name}</td>
                <td className="px-4 py-3 text-slate-600">{d.specialty}</td>
                <td className="px-4 py-3 text-slate-600">₹{d.fee}</td>
                <td className="px-4 py-3 text-slate-600">
                  {appointments.filter((a) => a.doctorId === d.id).length}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
