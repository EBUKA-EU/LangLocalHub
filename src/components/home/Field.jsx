// Reusable form field component with label
export default function Field({ label, children }) {
  return (
    <label className="grid gap-2">
      {/* Field label */}
      <span className="text-xs text-white/60">{label}</span>
      {/* Field input or content */}
      {children}
    </label>
  );
}
