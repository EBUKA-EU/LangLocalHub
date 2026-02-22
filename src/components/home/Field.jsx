export default function Field({ label, children }) {
    return (
      <label className="grid gap-2">
        <span className="text-xs text-white/60">{label}</span>
        {children}
      </label>
    );
  }