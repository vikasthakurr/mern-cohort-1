import { useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import Icon from "../components/Icon";

const demo = [
  { label: "Admin", email: "admin@med.com", password: "admin" },
  { label: "Doctor", email: "rao@med.com", password: "doctor" },
  { label: "Patient", email: "sam@med.com", password: "patient" },
];

const Login = () => {
  const { login, currentUser, role } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (currentUser) return <Navigate to={`/${role}`} replace />;

  function handleSubmit(e) {
    e.preventDefault();
    if (login(email.trim(), password)) {
      navigate("/");
    } else {
      setError("Invalid email or password.");
    }
  }

  const inputCls =
    "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/30";

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-linear-to-br from-green-700 to-green-950 p-12 text-white lg:flex">
        <div className="flex items-center gap-2 text-xl font-semibold">
          <span className="rounded-lg bg-yellow-400 p-1.5 text-green-950"><Icon name="cross" /></span>
          MediBook
        </div>
        <div>
          <h2 className="text-4xl font-semibold leading-tight">
            Care that fits <span class="text-yellow-300">your schedule.</span>
          </h2>
          <p className="mt-4 max-w-md text-green-100">
            Patients book, doctors approve, admins oversee. One portal for the whole clinic.
          </p>
        </div>
        <p className="text-sm text-green-200">© {new Date().getFullYear()} MediBook</p>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-semibold text-slate-900">Welcome back</h1>
          <p className="mt-1 text-sm text-slate-500">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              Email
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Password
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
            </label>
            {error && (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>
            )}
            <button className="w-full rounded-lg bg-green-600 py-2.5 text-sm font-semibold text-white hover:bg-green-700">
              Sign in
            </button>
          </form>

          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Demo accounts
            </p>
            <div className="mt-3 flex gap-2">
              {demo.map((d) => (
                <button
                  key={d.label}
                  type="button"
                  onClick={() => { setEmail(d.email); setPassword(d.password); setError(""); }}
                  className="flex-1 rounded-lg border border-slate-200 py-1.5 text-sm font-medium text-slate-700 hover:border-green-500 hover:text-green-700"
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
