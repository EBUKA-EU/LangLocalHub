import { useNavigate } from "react-router-dom";
import { useForm, useFieldArray } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthContext } from "../../context/AuthContext";

const apiURL = "https://nestjs-backend-api-wotz.onrender.com";

export default function AddInterpreterForm() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { token } = useAuthContext();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      is_active: true,
      type: "",
      address: {
        country: "",
        city: "",
        province: "",
        postal_code: "",
      },
      languages: [{ native: "", target: "" }],
      performance: { professionalism: 0, accuracy: 0 },
      badges: [],
      calls: [],
    },
  });

  // Dynamic arrays
  const {
    fields: languageFields,
    append: appendLanguage,
    remove: removeLanguage,
  } = useFieldArray({ control, name: "languages" });

  const {
    fields: badgeFields,
    append: appendBadge,
    remove: removeBadge,
  } = useFieldArray({ control, name: "badges" });

  const {
    fields: callFields,
    append: appendCall,
    remove: removeCall,
  } = useFieldArray({ control, name: "calls" });

  const mutation = useMutation({
    mutationFn: async (payload) => {
      const res = await fetch(`${apiURL}/interpreters`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || "Failed to create interpreter");
      }
      return res.json();
    },
    onSuccess: () => {
      // use whatever queryKey your list page uses
      queryClient.invalidateQueries({ queryKey: ["interpreterCache"] });
      navigate("/admin/interpreters");
    },
    onError: (err) => console.log("Error adding interpreter:", err),
  });

  const processData = (data) => {
    // react-hook-form gives strings by default.
    // Ensure numbers are numbers and optional arrays are omitted if empty.
    const payload = {
      ...data,
      performance: {
        professionalism: Number(data.performance?.professionalism ?? 0),
        accuracy: Number(data.performance?.accuracy ?? 0),
      },
      languages: (data.languages || []).map((l) => ({
        native: l.native,
        target: l.target,
      })),
      badges: (data.badges || []).length
        ? data.badges.map((b) => ({
            badge_name: b.badge_name,
            // date_attained is optional
            ...(b.date_attained ? { date_attained: b.date_attained } : {}),
          }))
        : undefined,
      calls: (data.calls || []).length
        ? data.calls.map((c) => ({
            ...c,
            mins: Number(c.mins),
            rate_per_min: Number(c.rate_per_min),
            pay: Number(c.pay),
            ...(c.call_rating_by_client !== undefined &&
            c.call_rating_by_client !== ""
              ? { call_rating_by_client: Number(c.call_rating_by_client) }
              : {}),
            ...(c.call_date ? { call_date: c.call_date } : {}),
            ...(c.call_id ? { call_id: c.call_id } : {}),
            ...(c.interpreter_comments
              ? { interpreter_comments: c.interpreter_comments }
              : {}),
            ...(c.client_feedback ? { client_feedback: c.client_feedback } : {}),
          }))
        : undefined,
    };

    // Remove undefined keys so Nest doesn’t validate empty arrays as present
    Object.keys(payload).forEach((k) => payload[k] === undefined && delete payload[k]);

    mutation.mutate(payload);
  };

  const inputStyle = {
    width: "100%",
    padding: 8,
    borderRadius: 4,
    border: "1px solid #ccc",
  };
  const labelStyle = { display: "block", marginBottom: 4 };
  const errorStyle = { color: "red", fontSize: 10 };

  return (
    <div
      style={{
        maxWidth: 720,
        margin: "2rem auto",
        padding: "2rem",
        background: "#fff",
        borderRadius: 8,
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        Add New Interpreter
      </h2>

      <form onSubmit={handleSubmit(processData)}>
        {/* Basic info */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>First Name</label>
            <input
              {...register("first_name", { required: "First name is required" })}
              style={inputStyle}
            />
            {errors.first_name && (
              <span style={errorStyle}>{errors.first_name.message}</span>
            )}
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Last Name</label>
            <input
              {...register("last_name", { required: "Last name is required" })}
              style={inputStyle}
            />
            {errors.last_name && (
              <span style={errorStyle}>{errors.last_name.message}</span>
            )}
          </div>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={labelStyle}>Email</label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
            })}
            style={inputStyle}
          />
          {errors.email && <span style={errorStyle}>{errors.email.message}</span>}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Interpreter Type</label>
            <input
              placeholder='e.g., certified, freelance, medical, legal'
              {...register("type", { required: "Type is required" })}
              style={inputStyle}
            />
            {errors.type && <span style={errorStyle}>{errors.type.message}</span>}
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Active</label>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input type="checkbox" {...register("is_active")} defaultChecked />
              <span>Available for work</span>
            </div>
            {errors.is_active && (
              <span style={errorStyle}>is_active is required</span>
            )}
          </div>
        </div>

        {/* Address */}
        <h3 style={{ marginTop: 16 }}>Address</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Country</label>
            <input
              {...register("address.country", { required: "Country is required" })}
              style={inputStyle}
            />
            {errors.address?.country && (
              <span style={errorStyle}>{errors.address.country.message}</span>
            )}
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>City</label>
            <input
              {...register("address.city", { required: "City is required" })}
              style={inputStyle}
            />
            {errors.address?.city && (
              <span style={errorStyle}>{errors.address.city.message}</span>
            )}
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Province/State</label>
            <input
              {...register("address.province", { required: "Province is required" })}
              style={inputStyle}
            />
            {errors.address?.province && (
              <span style={errorStyle}>{errors.address.province.message}</span>
            )}
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Postal Code</label>
            <input
              {...register("address.postal_code", {
                required: "Postal code is required",
              })}
              style={inputStyle}
            />
            {errors.address?.postal_code && (
              <span style={errorStyle}>{errors.address.postal_code.message}</span>
            )}
          </div>
        </div>

        {/* Languages */}
        <h3 style={{ marginTop: 16 }}>Languages</h3>
        {languageFields.map((field, index) => (
          <div
            key={field.id}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr auto",
              gap: 12,
              marginBottom: 12,
              alignItems: "end",
            }}
          >
            <div>
              <label style={labelStyle}>Native</label>
              <input
                {...register(`languages.${index}.native`, {
                  required: "Native language is required",
                })}
                style={inputStyle}
              />
              {errors.languages?.[index]?.native && (
                <span style={errorStyle}>{errors.languages[index].native.message}</span>
              )}
            </div>

            <div>
              <label style={labelStyle}>Target</label>
              <input
                {...register(`languages.${index}.target`, {
                  required: "Target language is required",
                })}
                style={inputStyle}
              />
              {errors.languages?.[index]?.target && (
                <span style={errorStyle}>{errors.languages[index].target.message}</span>
              )}
            </div>

            <button
              type="button"
              onClick={() => removeLanguage(index)}
              disabled={languageFields.length === 1}
              style={{
                padding: "8px 10px",
                borderRadius: 4,
                border: "1px solid #ccc",
                background: languageFields.length === 1 ? "#eee" : "#fff",
                cursor: languageFields.length === 1 ? "not-allowed" : "pointer",
              }}
              title="Remove language"
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => appendLanguage({ native: "", target: "" })}
          style={{
            padding: "8px 10px",
            borderRadius: 4,
            border: "1px solid #ccc",
            background: "#fff",
            marginBottom: 12,
          }}
        >
          + Add Language Pair
        </button>

        {/* Performance */}
        <h3 style={{ marginTop: 16 }}>Performance</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Professionalism (0-5)</label>
            <input
              type="number"
              step="1"
              min="0"
              max="5"
              {...register("performance.professionalism", {
                required: "Professionalism is required",
                valueAsNumber: true,
              })}
              style={inputStyle}
            />
            {errors.performance?.professionalism && (
              <span style={errorStyle}>
                {errors.performance.professionalism.message}
              </span>
            )}
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Accuracy (0-5)</label>
            <input
              type="number"
              step="1"
              min="0"
              max="5"
              {...register("performance.accuracy", {
                required: "Accuracy is required",
                valueAsNumber: true,
              })}
              style={inputStyle}
            />
            {errors.performance?.accuracy && (
              <span style={errorStyle}>{errors.performance.accuracy.message}</span>
            )}
          </div>
        </div>

        {/* Badges (optional) */}
        <h3 style={{ marginTop: 16 }}>Badges (Optional)</h3>
        {badgeFields.map((field, index) => (
          <div
            key={field.id}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr auto",
              gap: 12,
              marginBottom: 12,
              alignItems: "end",
            }}
          >
            <div>
              <label style={labelStyle}>Badge Name</label>
              <input
                {...register(`badges.${index}.badge_name`, {
                  required: "Badge name is required",
                })}
                style={inputStyle}
              />
              {errors.badges?.[index]?.badge_name && (
                <span style={errorStyle}>{errors.badges[index].badge_name.message}</span>
              )}
            </div>

            <div>
              <label style={labelStyle}>Date Attained (optional)</label>
              <input
                type="date"
                {...register(`badges.${index}.date_attained`)}
                style={inputStyle}
              />
            </div>

            <button
              type="button"
              onClick={() => removeBadge(index)}
              style={{
                padding: "8px 10px",
                borderRadius: 4,
                border: "1px solid #ccc",
                background: "#fff",
              }}
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => appendBadge({ badge_name: "", date_attained: "" })}
          style={{
            padding: "8px 10px",
            borderRadius: 4,
            border: "1px solid #ccc",
            background: "#fff",
            marginBottom: 12,
          }}
        >
          + Add Badge
        </button>

        {/* Calls (optional) */}
        <h3 style={{ marginTop: 16 }}>Calls (Optional)</h3>
        {callFields.map((field, index) => (
          <div
            key={field.id}
            style={{
              border: "1px solid #eee",
              borderRadius: 6,
              padding: 12,
              marginBottom: 12,
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label style={labelStyle}>Client ID</label>
                <input
                  {...register(`calls.${index}.client_id`, {
                    required: "client_id is required",
                  })}
                  style={inputStyle}
                />
                {errors.calls?.[index]?.client_id && (
                  <span style={errorStyle}>{errors.calls[index].client_id.message}</span>
                )}
              </div>

              <div>
                <label style={labelStyle}>Service Type</label>
                <input
                  placeholder="video call / phone call / in-person"
                  {...register(`calls.${index}.service_type`, {
                    required: "service_type is required",
                  })}
                  style={inputStyle}
                />
                {errors.calls?.[index]?.service_type && (
                  <span style={errorStyle}>
                    {errors.calls[index].service_type.message}
                  </span>
                )}
              </div>

              <div>
                <label style={labelStyle}>Start Time</label>
                <input
                  placeholder="09:30 AM"
                  {...register(`calls.${index}.start_time`, {
                    required: "start_time is required",
                  })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Call Date (optional)</label>
                <input type="date" {...register(`calls.${index}.call_date`)} style={inputStyle} />
              </div>

              <div>
                <label style={labelStyle}>Minutes</label>
                <input
                  type="number"
                  {...register(`calls.${index}.mins`, {
                    required: "mins is required",
                    valueAsNumber: true,
                  })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Rate per Min</label>
                <input
                  type="number"
                  step="0.01"
                  {...register(`calls.${index}.rate_per_min`, {
                    required: "rate_per_min is required",
                    valueAsNumber: true,
                  })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Pay</label>
                <input
                  type="number"
                  step="0.01"
                  {...register(`calls.${index}.pay`, {
                    required: "pay is required",
                    valueAsNumber: true,
                  })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Status</label>
                <input
                  placeholder="completed / cancelled / no-show"
                  {...register(`calls.${index}.status`, {
                    required: "status is required",
                  })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Billable (yes/no)</label>
                <input
                  {...register(`calls.${index}.billable`, {
                    required: "billable is required",
                  })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Dropped (yes/no)</label>
                <input
                  {...register(`calls.${index}.dropped`, {
                    required: "dropped is required",
                  })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Client Rating (optional)</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  {...register(`calls.${index}.call_rating_by_client`)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Call ID (optional)</label>
                <input {...register(`calls.${index}.call_id`)} style={inputStyle} />
              </div>
            </div>

            <div style={{ marginTop: 12 }}>
              <label style={labelStyle}>Interpreter Comments (optional)</label>
              <textarea
                rows={2}
                {...register(`calls.${index}.interpreter_comments`)}
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>

            <div style={{ marginTop: 12 }}>
              <label style={labelStyle}>Client Feedback (optional)</label>
              <textarea
                rows={2}
                {...register(`calls.${index}.client_feedback`)}
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>

            <div style={{ marginTop: 12 }}>
              <button
                type="button"
                onClick={() => removeCall(index)}
                style={{
                  padding: "8px 10px",
                  borderRadius: 4,
                  border: "1px solid #ccc",
                  background: "#fff",
                }}
              >
                Remove Call
              </button>
            </div>
          </div>
        ))}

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
          style={{
            padding: "8px 10px",
            borderRadius: 4,
            border: "1px solid #ccc",
            background: "#fff",
            marginBottom: 18,
          }}
        >
          + Add Call
        </button>

        {/* Actions */}
        <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
          <button
            type="submit"
            disabled={mutation.isPending}
            style={{
              flex: 1,
              padding: 10,
              background: "#1976d2",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              fontWeight: "bold",
              fontSize: 16,
              opacity: mutation.isPending ? 0.7 : 1,
              cursor: mutation.isPending ? "not-allowed" : "pointer",
            }}
          >
            {mutation.isPending ? "Saving..." : "Add Interpreter"}
          </button>

          <button
            type="button"
            style={{
              flex: 1,
              padding: 10,
              background: "#aaa",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              fontWeight: "bold",
              fontSize: 16,
            }}
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}