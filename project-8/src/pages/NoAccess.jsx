import { Link } from "react-router";

const NoAccess = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-6 text-center">
      <p className="text-6xl font-bold text-green-600">403</p>
      <h1 className="mt-4 text-2xl font-semibold text-slate-900">Access denied</h1>
      <p className="mt-2 max-w-sm text-slate-500">
        Your role does not have permission to view this page.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-700"
      >
        Back to my dashboard
      </Link>
    </div>
  );
};

export default NoAccess;
