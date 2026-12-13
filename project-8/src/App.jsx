import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/DashboardLayout";
import Login from "./pages/Login";
import NoAccess from "./pages/NoAccess";
import Doctors from "./pages/patient/Doctors";
import MyAppointments from "./pages/patient/MyAppointments";
import DoctorAppointments from "./pages/doctor/DoctorAppointments";
import AdminOverview from "./pages/admin/AdminOverview";
import AdminAppointments from "./pages/admin/AdminAppointments";
import AdminDoctors from "./pages/admin/AdminDoctors";

function HomeRedirect() {
  const { role } = useAuth();
  return <Navigate to={role ? `/${role}` : "/login"} replace />;
}

const guard = (roles) => (
  <ProtectedRoute allow={roles}>
    <DashboardLayout />
  </ProtectedRoute>
);

const App = () => {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomeRedirect />} />
            <Route path="/login" element={<Login />} />
            <Route path="/no-access" element={<NoAccess />} />

            <Route path="/patient" element={guard(["patient"])}>
              <Route index element={<Navigate to="doctors" replace />} />
              <Route path="doctors" element={<Doctors />} />
              <Route path="appointments" element={<MyAppointments />} />
            </Route>

            <Route path="/doctor" element={guard(["doctor"])}>
              <Route index element={<Navigate to="appointments" replace />} />
              <Route path="appointments" element={<DoctorAppointments />} />
            </Route>

            <Route path="/admin" element={guard(["admin"])}>
              <Route index element={<AdminOverview />} />
              <Route path="appointments" element={<AdminAppointments />} />
              <Route path="doctors" element={<AdminDoctors />} />
            </Route>

            <Route path="*" element={<HomeRedirect />} />
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
};

export default App;
