import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import PageHeader from "../../components/PageHeader";
import AppointmentsTable from "../../components/AppointmentsTable";

export default function MyAppointments() {
  const { currentUser } = useAuth();
  const { appointments, getDoctorName } = useData();
  const mine = appointments.filter((a) => a.patientEmail === currentUser.email);

  return (
    <>
      <PageHeader title="My appointments" subtitle="Track the status of your requests." />
      <AppointmentsTable appointments={mine} getDoctorName={getDoctorName} columns={["doctor"]} />
    </>
  );
}
