import Icon from "./Icon";

const tones = {
  teal: "bg-green-100 text-green-700",
  amber: "bg-yellow-50 text-yellow-700",
  emerald: "bg-emerald-50 text-emerald-700",
  rose: "bg-rose-50 text-rose-700",
};

export default function StatCard({ label, value, icon, tone = "teal" }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className={`rounded-lg p-3 ${tones[tone]}`}>
        <Icon name={icon} className="h-6 w-6" />
      </div>
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-2xl font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  );
}
