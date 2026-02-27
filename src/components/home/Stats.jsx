// Statistic card for hero section or dashboard
export default function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      {/* Stat label */}
      <div className="text-xs text-white/55">{label}</div>
      {/* Stat value */}
      <div className="mt-1 text-sm font-semibold text-white">{value}</div>
    </div>
  );
}
