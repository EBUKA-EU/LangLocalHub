export default function Stat({ label, value }) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-xs text-white/55">{label}</div>
        <div className="mt-1 text-sm font-semibold text-white">{value}</div>
      </div>
    );
  }