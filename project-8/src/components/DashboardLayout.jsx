import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import Icon from "./Icon";

const navByRole = {
  patient: [
    { to: "/patient/doctors", label: "Find Doctors", icon: "stethoscope" },
    { to: "/patient/appointments", label: "My Appointments", icon: "calendar" },
  ],
  doctor: [
    { to: "/doctor/appointments", label: "Appointment Requests", icon: "calendar" },
  ],
  admin: [
    { to: "/admin", label: "Overview", icon: "home", end: true },
    { to: "/admin/appointments", label: "All Appointments", icon: "calendar" },
    { to: "/admin/doctors", label: "Doctors", icon: "users" },
  ],
};

const roleLabel = { patient: "Patient", doctor: "Doctor", admin: "Administrator" };

export default function DashboardLayout() {
  const { currentUser, role, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen lg:flex">
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-green-950 text-green-100 transition-transform lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-2 px-6 py-5 text-white">
          <span className="rounded-lg bg-yellow-400 p-1.5 text-green-950">
            <Icon name="cross" className="h-5 w-5" />
          </span>
          <span className="text-lg font-semibold">MediBook</span>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {navByRole[role].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-yellow-400 text-green-950"
                    : "hover:bg-green-900 hover:text-white"
                }`
              }
            >
              <Icon name={item.icon} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="m-3 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-green-900 hover:text-white"
        >
          <Icon name="logout" />
          Log out
        </button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur sm:px-8">
          <button
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Icon name="menu" />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900">{currentUser.name}</p>
              <p className="text-xs text-slate-500">{roleLabel[role]}</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-100 font-semibold text-yellow-800">
              {currentUser.name.replace(/^(Dr\.|Patient|Admin)\s*/, "").charAt(0)}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
