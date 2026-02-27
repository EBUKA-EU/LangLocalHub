// Import necessary hooks and utilities
import { useNavigate } from "react-router-dom";
import { useForm, useFieldArray } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthContext } from "../../context/AuthContext";

// Base URL for the backend API
const apiURL = "https://nestjs-backend-api-wotz.onrender.com";

// Main form component for adding a new interpreter
export default function AddInterpreterForm() {
  // Navigation hook for redirecting
  const navigate = useNavigate();
  // React Query client for cache management
  const queryClient = useQueryClient();
  // Get authentication token from context
  const { token } = useAuthContext();

  // Initialize the form with default values and validation
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isDirty },
  } = useForm({
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      is_active: true,
      type: "",
      address: { country: "", city: "", province: "", postal_code: "" },
      languages: [{ native: "", target: "" }],
      performance: { professionalism: 0, accuracy: 0 },
      badges: [],
      calls: [],
    },
  });

  // Manage dynamic language fields
  const {
    fields: languageFields,
    append: appendLanguage,
    remove: removeLanguage,
  } = useFieldArray({ control, name: "languages" });

  // Manage dynamic badge fields
  const {
    fields: badgeFields,
    append: appendBadge,
    remove: removeBadge,
  } = useFieldArray({ control, name: "badges" });

  // Manage dynamic call fields
  const {
    fields: callFields,
    append: appendCall,
    remove: removeCall,
  } = useFieldArray({ control, name: "calls" });

  // Mutation for creating a new interpreter
  const createMutation = useMutation({
    mutationFn: async (payload) => {
      // Send POST request to create interpreter
      const response = await fetch(`${apiURL}/interpreters`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const text = await response.text().catch(() => "");
        throw new Error(text || "Failed to create interpreter");
      }
      return response.json();
    },
    onSuccess: () => {
      // your list uses different keys in different places; keep both safe
      queryClient.invalidateQueries({ queryKey: ["interpreters"] });
      queryClient.invalidateQueries({ queryKey: ["interpreterCache"] });
      navigate("/admin/interpreters");
    },
  });

  const processData = (formValues) => {
    const payload = {
      first_name: formValues.first_name,
      last_name: formValues.last_name,
      email: formValues.email,
      is_active: Boolean(formValues.is_active),
      type: formValues.type,

      address: {
        country: formValues.address?.country,
        city: formValues.address?.city,
        province: formValues.address?.province,
        postal_code: formValues.address?.postal_code,
      },

      languages: (formValues.languages || []).map((languagePair) => ({
        native: languagePair.native,
        target: languagePair.target,
      })),

      performance: {
        professionalism: Number(formValues.performance?.professionalism ?? 0),
        accuracy: Number(formValues.performance?.accuracy ?? 0),
      },

      // ✅ no date_attained sent
      badges: (formValues.badges || []).length
        ? formValues.badges
            .map((badgeItem) => ({
              badge_name: (badgeItem.badge_name || "").trim(),
            }))
            .filter((badgeItem) => badgeItem.badge_name)
        : undefined,

      // ✅ no call_date sent
      calls: (formValues.calls || []).length
        ? formValues.calls
            .map((callItem) => ({
              ...(callItem.call_id
                ? { call_id: String(callItem.call_id) }
                : {}),
              client_id: String(callItem.client_id || ""),
              start_time: String(callItem.start_time || ""),
              mins: Number(callItem.mins),
              rate_per_min: Number(callItem.rate_per_min),
              pay: Number(callItem.pay),
              status: String(callItem.status || ""),
              billable: String(callItem.billable || ""),
              dropped: String(callItem.dropped || ""),
              service_type: String(callItem.service_type || ""),

              ...(callItem.interpreter_comments
                ? {
                    interpreter_comments: String(callItem.interpreter_comments),
                  }
                : {}),
              ...(callItem.client_feedback
                ? { client_feedback: String(callItem.client_feedback) }
                : {}),
              ...(callItem.call_rating_by_client !== undefined &&
              callItem.call_rating_by_client !== ""
                ? {
                    call_rating_by_client: Number(
                      callItem.call_rating_by_client,
                    ),
                  }
                : {}),
            }))
            .filter((callItem) => callItem.client_id)
        : undefined,
    };

    Object.keys(payload).forEach(
      (key) => payload[key] === undefined && delete payload[key],
    );

    createMutation.mutate(payload);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20";
  const labelClass = "mb-1 block text-sm font-medium text-gray-700";
  const helpClass = "mt-1 text-xs text-gray-500";
  const errorClass = "mt-1 text-xs text-red-600";
  const sectionTitleClass = "text-base font-semibold text-gray-900";
  const cardClass = "rounded-xl border border-gray-200 bg-gray-50 p-4";

  const buttonBaseClass =
    "inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-600/30 disabled:cursor-not-allowed disabled:opacity-60";
  const buttonPrimaryClass = `${buttonBaseClass} bg-blue-600 text-white hover:bg-blue-700`;
  const buttonSecondaryClass = `${buttonBaseClass} border border-gray-300 bg-white text-gray-700 hover:bg-gray-50`;
  const buttonDangerClass = `${buttonBaseClass} border border-gray-300 bg-white text-gray-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200`;

  if (!token) {
    return (
      <div className="mx-auto max-w-5xl p-4 sm:p-6">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <p className="text-sm text-gray-700">
            Please login again (token missing).
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-6">
      <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-sm ring-1 ring-gray-200">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Add New Interpreter
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Create an interpreter record (dates are handled by the backend).
            </p>
            {!isDirty && (
              <p className="mt-2 text-xs text-gray-400">
                Fill the form to continue.
              </p>
            )}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className={buttonSecondaryClass}
            >
              Cancel
            </button>

            <button
              type="submit"
              form="add-interpreter-form"
              disabled={createMutation.isPending}
              className={buttonPrimaryClass}
            >
              {createMutation.isPending ? "Saving..." : "Create"}
            </button>
          </div>
        </div>

        {/* Error */}
        {createMutation.isError && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <span className="font-semibold">Create failed:</span>{" "}
            {createMutation.error.message}
          </div>
        )}

        <form id="add-interpreter-form" onSubmit={handleSubmit(processData)}>
          {/* Basic */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>First Name</label>
              <input
                {...register("first_name", {
                  required: "First name is required",
                })}
                className={inputClass}
                placeholder="John"
              />
              {errors.first_name && (
                <p className={errorClass}>{errors.first_name.message}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Last Name</label>
              <input
                {...register("last_name", {
                  required: "Last name is required",
                })}
                className={inputClass}
                placeholder="Doe"
              />
              {errors.last_name && (
                <p className={errorClass}>{errors.last_name.message}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Email</label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Invalid email",
                  },
                })}
                className={inputClass}
                placeholder="john@example.com"
              />
              {errors.email && (
                <p className={errorClass}>{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Interpreter Type</label>
              <input
                {...register("type", { required: "Type is required" })}
                className={inputClass}
                placeholder="certified / freelance / medical / legal"
              />
              {errors.type && (
                <p className={errorClass}>{errors.type.message}</p>
              )}
            </div>

            {/* Active switch */}
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <p className="text-sm font-semibold text-gray-900">Active</p>
              <p className={helpClass}>
                Toggle if the interpreter is available for work.
              </p>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm text-gray-700">Available</span>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    {...register("is_active")}
                    className="peer sr-only"
                  />
                  <div className="h-6 w-11 rounded-full bg-gray-300 transition peer-checked:bg-blue-600" />
                  <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
                </label>
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="mt-8">
            <h3 className={sectionTitleClass}>Address</h3>

            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Country</label>
                <input
                  {...register("address.country", {
                    required: "Country is required",
                  })}
                  className={inputClass}
                  placeholder="Canada"
                />
                {errors.address?.country && (
                  <p className={errorClass}>{errors.address.country.message}</p>
                )}
              </div>

              <div>
                <label className={labelClass}>City</label>
                <input
                  {...register("address.city", {
                    required: "City is required",
                  })}
                  className={inputClass}
                  placeholder="Halifax"
                />
                {errors.address?.city && (
                  <p className={errorClass}>{errors.address.city.message}</p>
                )}
              </div>

              <div>
                <label className={labelClass}>Province/State</label>
                <input
                  {...register("address.province", {
                    required: "Province is required",
                  })}
                  className={inputClass}
                  placeholder="Nova Scotia"
                />
                {errors.address?.province && (
                  <p className={errorClass}>
                    {errors.address.province.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>Postal Code</label>
                <input
                  {...register("address.postal_code", {
                    required: "Postal code is required",
                  })}
                  className={inputClass}
                  placeholder="B3H 1Y3"
                />
                {errors.address?.postal_code && (
                  <p className={errorClass}>
                    {errors.address.postal_code.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <h3 className={sectionTitleClass}>Languages</h3>
              <button
                type="button"
                onClick={() => appendLanguage({ native: "", target: "" })}
                className={buttonSecondaryClass}
              >
                + Add
              </button>
            </div>

            <div className="mt-3 space-y-3">
              {languageFields.map((languageField, languageIndex) => (
                <div key={languageField.id} className={cardClass}>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-end">
                    <div>
                      <label className={labelClass}>Native</label>
                      <input
                        {...register(`languages.${languageIndex}.native`, {
                          required: "Native language is required",
                        })}
                        className={inputClass}
                        placeholder="English"
                      />
                      {errors.languages?.[languageIndex]?.native && (
                        <p className={errorClass}>
                          {errors.languages[languageIndex].native.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>Target</label>
                      <input
                        {...register(`languages.${languageIndex}.target`, {
                          required: "Target language is required",
                        })}
                        className={inputClass}
                        placeholder="French"
                      />
                      {errors.languages?.[languageIndex]?.target && (
                        <p className={errorClass}>
                          {errors.languages[languageIndex].target.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeLanguage(languageIndex)}
                      disabled={languageFields.length === 1}
                      className={buttonDangerClass}
                      title="Remove language"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance */}
          <div className="mt-8">
            <h3 className={sectionTitleClass}>Performance</h3>
            <p className={helpClass}>Rating scale: 0-100.</p>

            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className={cardClass}>
                <label className={labelClass}>Professionalism</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  {...register("performance.professionalism", {
                    required: "Professionalism is required",
                    valueAsNumber: true,
                  })}
                  className={inputClass}
                />
                {errors.performance?.professionalism && (
                  <p className={errorClass}>
                    {errors.performance.professionalism.message}
                  </p>
                )}
              </div>

              <div className={cardClass}>
                <label className={labelClass}>Accuracy</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  {...register("performance.accuracy", {
                    required: "Accuracy is required",
                    valueAsNumber: true,
                  })}
                  className={inputClass}
                />
                {errors.performance?.accuracy && (
                  <p className={errorClass}>
                    {errors.performance.accuracy.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Badges (optional) */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <h3 className={sectionTitleClass}>Badges (Optional)</h3>
              <button
                type="button"
                onClick={() => appendBadge({ badge_name: "" })}
                className={buttonSecondaryClass}
              >
                + Add
              </button>
            </div>

            <div className="mt-3 space-y-3">
              {badgeFields.map((badgeField, badgeIndex) => (
                <div key={badgeField.id} className={cardClass}>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
                    <div>
                      <label className={labelClass}>Badge Name</label>
                      <input
                        {...register(`badges.${badgeIndex}.badge_name`, {
                          required: "Badge name is required",
                        })}
                        className={inputClass}
                        placeholder="CCHI / NBCMI / etc."
                      />
                      {errors.badges?.[badgeIndex]?.badge_name && (
                        <p className={errorClass}>
                          {errors.badges[badgeIndex].badge_name.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeBadge(badgeIndex)}
                      className={buttonDangerClass}
                    >
                      Remove
                    </button>
                  </div>

                  <p className={helpClass}>
                    Date attained is handled automatically by the backend.
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Calls (optional) */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <h3 className={sectionTitleClass}>Calls (Optional)</h3>
              <button
                type="button"
                onClick={() =>
                  appendCall({
                    client_id: "",
                    start_time: "",
                    mins: 0,
                    rate_per_min: 0,
                    pay: 0,
                    status: "",
                    billable: "yes",
                    dropped: "no",
                    service_type: "",
                  })
                }
                className={buttonSecondaryClass}
              >
                + Add
              </button>
            </div>

            <div className="mt-3 space-y-4">
              {callFields.map((callField, callIndex) => (
                <div
                  key={callField.id}
                  className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-extrabold text-gray-900">
                        Call #{callIndex + 1}
                      </p>
                      <p className="text-xs text-gray-500">
                        Dates are handled by the backend.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeCall(callIndex)}
                      className={buttonDangerClass}
                    >
                      Remove
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Client ID</label>
                      <input
                        {...register(`calls.${callIndex}.client_id`, {
                          required: "client_id is required",
                        })}
                        className={inputClass}
                        placeholder="client_123"
                      />
                      {errors.calls?.[callIndex]?.client_id && (
                        <p className={errorClass}>
                          {errors.calls[callIndex].client_id.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>Service Type</label>
                      <input
                        {...register(`calls.${callIndex}.service_type`, {
                          required: "service_type is required",
                        })}
                        className={inputClass}
                        placeholder="video / phone / in-person"
                      />
                      {errors.calls?.[callIndex]?.service_type && (
                        <p className={errorClass}>
                          {errors.calls[callIndex].service_type.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>Start Time</label>
                      <input
                        {...register(`calls.${callIndex}.start_time`, {
                          required: "start_time is required",
                        })}
                        className={inputClass}
                        placeholder="09:30 AM"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Status</label>
                      <input
                        {...register(`calls.${callIndex}.status`, {
                          required: "status is required",
                        })}
                        className={inputClass}
                        placeholder="completed / cancelled / no-show"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Minutes</label>
                      <input
                        type="number"
                        {...register(`calls.${callIndex}.mins`, {
                          required: "mins is required",
                          valueAsNumber: true,
                        })}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Rate per Min</label>
                      <input
                        type="number"
                        step="0.01"
                        {...register(`calls.${callIndex}.rate_per_min`, {
                          required: "rate_per_min is required",
                          valueAsNumber: true,
                        })}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Pay</label>
                      <input
                        type="number"
                        step="0.01"
                        {...register(`calls.${callIndex}.pay`, {
                          required: "pay is required",
                          valueAsNumber: true,
                        })}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Billable (yes/no)</label>
                      <input
                        {...register(`calls.${callIndex}.billable`, {
                          required: "billable is required",
                        })}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Dropped (yes/no)</label>
                      <input
                        {...register(`calls.${callIndex}.dropped`, {
                          required: "dropped is required",
                        })}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Client Rating (optional)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="5"
                        {...register(
                          `calls.${callIndex}.call_rating_by_client`,
                        )}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Call ID (optional)</label>
                      <input
                        {...register(`calls.${callIndex}.call_id`)}
                        className={inputClass}
                        placeholder="auto / optional"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>
                        Interpreter Comments (optional)
                      </label>
                      <textarea
                        rows={2}
                        {...register(`calls.${callIndex}.interpreter_comments`)}
                        className={`${inputClass} resize-y`}
                        placeholder="Any notes about the call..."
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>
                        Client Feedback (optional)
                      </label>
                      <textarea
                        rows={2}
                        {...register(`calls.${callIndex}.client_feedback`)}
                        className={`${inputClass} resize-y`}
                        placeholder="Client feedback..."
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom actions */}
          <div className="mt-8 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className={buttonSecondaryClass}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={createMutation.isPending}
              className={buttonPrimaryClass}
            >
              {createMutation.isPending ? "Saving..." : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
