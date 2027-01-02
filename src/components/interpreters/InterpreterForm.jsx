// Form shared by the Add and Edit pages
import { get, useFieldArray, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import TextField from "../forms/TextField";
import {
  emptyBadge,
  emptyCall,
  emptyLanguage,
  toPayload,
} from "./interpreterFormData";

const buttonClass =
  "inline-flex min-h-11 items-center justify-center rounded-lg lg:min-h-0 px-3 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-600/30 disabled:cursor-not-allowed disabled:opacity-60";
const primaryButton = `${buttonClass} bg-blue-600 text-white hover:bg-blue-700`;
const secondaryButton = `${buttonClass} border border-gray-300 bg-white text-gray-700 hover:bg-gray-50`;
const removeButton = `${buttonClass} border border-gray-300 bg-white text-gray-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200`;
const cardClass = "rounded-xl border border-gray-200 bg-gray-50 p-4";
const helpClass = "mt-1 text-xs text-gray-500";

// Validation rules, matching the limits the backend enforces
const requiredText = (label) => ({
  // Also rejects a value made only of spaces
  validate: (value) => !!value?.trim() || `${label} is required`,
});
const requiredNumber = (label, { min = 0, max } = {}) => ({
  valueAsNumber: true,
  required: `${label} is required`,
  min: { value: min, message: `${label} cannot be less than ${min}` },
  ...(max !== undefined && {
    max: { value: max, message: `${label} cannot be more than ${max}` },
  }),
});
const emailRules = {
  required: "Email is required",
  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" },
};
const clientRatingRules = {
  valueAsNumber: true,
  min: { value: 1, message: "Client rating must be from 1 to 5" },
  max: { value: 5, message: "Client rating must be from 1 to 5" },
};

function Section({ title, onAdd, addLabel, children }) {
  return (
    <section className="mt-8">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>
        {onAdd && (
          <button
            type="button"
            onClick={onAdd}
            aria-label={addLabel}
            className={secondaryButton}
          >
            + Add
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

function YesNoField(props) {
  return (
    <TextField as="select" {...props}>
      <option value="yes">Yes</option>
      <option value="no">No</option>
    </TextField>
  );
}

export default function InterpreterForm({
  title,
  description,
  defaultValues,
  onSubmit,
  submitLabel,
  isSaving,
  error,
}) {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({ defaultValues });

  const languages = useFieldArray({ control, name: "languages" });
  const badges = useFieldArray({ control, name: "badges" });
  const calls = useFieldArray({ control, name: "calls" });

  // Everything a TextField needs to be part of the form
  const field = (name, label, rules) => ({
    label,
    error: get(errors, name)?.message,
    ...register(name, rules),
  });
  const textField = (name, label) => field(name, label, requiredText(label));

  // Shown above and below the form, because the form can be long
  const actions = (
    <>
      <button
        type="button"
        onClick={() => navigate(-1)}
        className={secondaryButton}
      >
        Cancel
      </button>
      <button
        type="submit"
        form="interpreter-form"
        disabled={isSaving}
        className={primaryButton}
      >
        {isSaving ? "Saving..." : submitLabel}
      </button>
    </>
  );

  return (
    <div className="mx-auto mt-4 max-w-5xl lg:mt-0 lg:p-6">
      <div className="rounded-2xl bg-white p-4 sm:p-8 shadow-sm ring-1 ring-gray-200">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
            <p className="mt-1 text-sm text-gray-500">{description}</p>
          </div>
          <div className="flex gap-2">{actions}</div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* noValidate: show our own messages instead of the browser's */}
        <form
          id="interpreter-form"
          noValidate
          onSubmit={handleSubmit((values) => onSubmit(toPayload(values)))}
        >
          {/* Basic details */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              {...textField("first_name", "First Name")}
              placeholder="John"
            />
            <TextField
              {...textField("last_name", "Last Name")}
              placeholder="Doe"
            />
            <TextField
              {...field("email", "Email", emailRules)}
              type="email"
              placeholder="john@example.com"
            />
            <TextField
              {...textField("type", "Interpreter Type")}
              placeholder="certified / freelance / medical / legal"
            />
          </div>

          <label
            className={`mt-5 flex cursor-pointer items-center justify-between ${cardClass}`}
          >
            <span>
              <span className="block text-sm font-semibold text-gray-900">
                Active
              </span>
              <span className={`block ${helpClass}`}>
                Turn on if the interpreter is available for work.
              </span>
            </span>
            <span className="relative inline-flex items-center">
              <input
                type="checkbox"
                {...register("is_active")}
                className="peer sr-only"
              />
              <span className="h-6 w-11 rounded-full bg-gray-300 transition peer-checked:bg-blue-600 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600/40" />
              <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
            </span>
          </label>

          <Section title="Address">
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField
                {...textField("address.country", "Country")}
                placeholder="Canada"
              />
              <TextField
                {...textField("address.city", "City")}
                placeholder="Halifax"
              />
              <TextField
                {...textField("address.province", "Province/State")}
                placeholder="Nova Scotia"
              />
              <TextField
                {...textField("address.postal_code", "Postal Code")}
                placeholder="B3H 1Y3"
              />
            </div>
          </Section>

          <Section
            title="Languages"
            onAdd={() => languages.append(emptyLanguage)}
            addLabel="Add language"
          >
            <p className={helpClass}>
              At least one language pair is required. To replace the only one,
              edit it or add another first.
            </p>
            <div className="mt-3 space-y-3">
              {languages.fields.map((language, index) => (
                <div key={language.id} className={cardClass}>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-start">
                    <TextField
                      {...textField(`languages.${index}.native`, "Native")}
                      placeholder="English"
                    />
                    <TextField
                      {...textField(`languages.${index}.target`, "Target")}
                      placeholder="French"
                    />
                    <button
                      type="button"
                      onClick={() => languages.remove(index)}
                      disabled={languages.fields.length === 1}
                      aria-label={`Remove language ${index + 1}`}
                      className={`${removeButton} sm:mt-6`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Performance">
            <p className={helpClass}>Rating scale: 0-100.</p>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField
                {...field(
                  "performance.professionalism",
                  "Professionalism",
                  requiredNumber("Professionalism", { max: 100 }),
                )}
                type="number"
                className={cardClass}
              />
              <TextField
                {...field(
                  "performance.accuracy",
                  "Accuracy",
                  requiredNumber("Accuracy", { max: 100 }),
                )}
                type="number"
                className={cardClass}
              />
            </div>
          </Section>

          <Section
            title="Badges (Optional)"
            onAdd={() => badges.append(emptyBadge)}
            addLabel="Add badge"
          >
            <p className={helpClass}>New badges are dated today.</p>
            <div className="mt-3 space-y-3">
              {badges.fields.map((badge, index) => (
                <div key={badge.id} className={cardClass}>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto] sm:items-start">
                    <TextField
                      {...textField(`badges.${index}.badge_name`, "Badge Name")}
                      placeholder="CCHI / NBCMI / etc."
                    />
                    <button
                      type="button"
                      onClick={() => badges.remove(index)}
                      aria-label={`Remove badge ${index + 1}`}
                      className={`${removeButton} sm:mt-6`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section
            title="Calls (Optional)"
            onAdd={() => calls.append(emptyCall)}
            addLabel="Add call"
          >
            <p className={helpClass}>New calls are dated today.</p>
            <div className="mt-3 space-y-4">
              {calls.fields.map((call, index) => {
                const name = (key) => `calls.${index}.${key}`;
                return (
                  <div
                    key={call.id}
                    className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-gray-900">
                          Call #{index + 1}
                        </p>
                        {/* Not editable: the backend uses it to find the call */}
                        {call.call_id && (
                          <p className="break-all text-xs text-gray-500">
                            ID: {call.call_id}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => calls.remove(index)}
                        aria-label={`Remove call ${index + 1}`}
                        className={removeButton}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <TextField
                        {...textField(name("client_id"), "Client ID")}
                        placeholder="client_123"
                      />
                      <TextField
                        {...textField(name("service_type"), "Service Type")}
                        placeholder="video / phone / in-person"
                      />
                      <TextField
                        {...textField(name("start_time"), "Start Time")}
                        placeholder="09:30 AM"
                      />
                      <TextField
                        {...textField(name("status"), "Status")}
                        placeholder="completed / cancelled / no-show"
                      />
                      <TextField
                        {...field(
                          name("mins"),
                          "Minutes",
                          requiredNumber("Minutes"),
                        )}
                        type="number"
                      />
                      <TextField
                        {...field(
                          name("rate_per_min"),
                          "Rate per Minute",
                          requiredNumber("Rate per Minute"),
                        )}
                        type="number"
                        step="0.01"
                      />
                      <TextField
                        {...field(name("pay"), "Pay", requiredNumber("Pay"))}
                        type="number"
                        step="0.01"
                      />
                      <TextField
                        {...field(
                          name("call_rating_by_client"),
                          "Client Rating, 1-5 (optional)",
                          clientRatingRules,
                        )}
                        type="number"
                      />
                      <YesNoField {...field(name("billable"), "Billable")} />
                      <YesNoField {...field(name("dropped"), "Dropped")} />
                      <TextField
                        as="textarea"
                        rows={2}
                        className="sm:col-span-2"
                        {...field(
                          name("interpreter_comments"),
                          "Interpreter Comments (optional)",
                        )}
                      />
                      <TextField
                        as="textarea"
                        rows={2}
                        className="sm:col-span-2"
                        {...field(
                          name("client_feedback"),
                          "Client Feedback (optional)",
                        )}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>

          <div className="mt-8 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            {actions}
          </div>
        </form>
      </div>
    </div>
  );
}
