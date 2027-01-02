import { useId } from "react";

// 16px text on small screens: iPhones zoom in on fields with smaller text
const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 lg:text-sm";

// Labelled form field. The label and error message are linked to the input, so
// screen readers announce them. Use `as` for a "select" or "textarea".
export default function TextField({
  label,
  error,
  as = "input",
  className = "",
  ...inputProps
}) {
  const Input = as;
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1 block text-sm font-medium text-gray-700"
      >
        {label}
      </label>
      <Input
        id={id}
        className={inputClass}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
