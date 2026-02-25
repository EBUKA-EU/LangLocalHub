import { useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm, useFieldArray } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthContext } from "../../context/AuthContext";
import { apiFetch } from "../../api/apiClient";

function buildDefaults(i) {
  return {
    first_name: i?.first_name ?? "",
    last_name: i?.last_name ?? "",
    email: i?.email ?? "",
    is_active: Boolean(i?.is_active ?? true),
    type: i?.type ?? "",

    address: {
      country: i?.address?.country ?? "",
      city: i?.address?.city ?? "",
      province: i?.address?.province ?? "",
      postal_code: i?.address?.postal_code ?? "",
    },

    languages:
      Array.isArray(i?.languages) && i.languages.length
        ? i.languages.map((l) => ({
            native: l?.native ?? "",
            target: l?.target ?? "",
          }))
        : [{ native: "", target: "" }],

    performance: {
      professionalism: Number(i?.performance?.professionalism ?? 0),
      accuracy: Number(i?.performance?.accuracy ?? 0),
    },

    // ✅ no dates in FE
    badges: Array.isArray(i?.badges)
      ? i.badges.map((b) => ({
          badge_name: b?.badge_name ?? "",
        }))
      : [],

    // ✅ no dates in FE
    calls: Array.isArray(i?.calls)
      ? i.calls.map((c) => ({
          call_id: c?.call_id ?? "",
          client_id: c?.client_id ?? "",
          start_time: c?.start_time ?? "",
          mins: Number(c?.mins ?? 0),
          rate_per_min: Number(c?.rate_per_min ?? 0),
          pay: Number(c?.pay ?? 0),
          status: c?.status ?? "",
          billable: c?.billable ?? "yes",
          dropped: c?.dropped ?? "no",
          interpreter_comments: c?.interpreter_comments ?? "",
          client_feedback: c?.client_feedback ?? "",
          call_rating_by_client:
            c?.call_rating_by_client === undefined || c?.call_rating_by_client === null
              ? ""
              : Number(c.call_rating_by_client),
          service_type: c?.service_type ?? "",
        }))
      : [],
  };
}

export default function EditInterpreter() {
  const navigate = useNavigate();
  const { id } = useParams();
  const queryClient = useQueryClient();
  const { token } = useAuthContext();

  const {
    data: interpreter,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["interpreter", id],
    queryFn: () => apiFetch(`/interpreters/${id}`, { token }),
    enabled: !!token && !!id,
  });

  const defaultValues = useMemo(() => buildDefaults(interpreter), [interpreter]);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isDirty },
  } = useForm({ defaultValues });

  useEffect(() => {
    if (interpreter) reset(buildDefaults(interpreter));
  }, [interpreter, reset]);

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

  const patchMutation = useMutation({
    mutationFn: (payload) =>
      apiFetch(`/interpreters/${id}`, {
        method: "PATCH",
        token,
        body: payload,
      }),

    onMutate: async (payload) => {
      await queryClient.cancelQueries({ queryKey: ["interpreters"] });
      await queryClient.cancelQueries({ queryKey: ["interpreter", id] });

      const prevList = queryClient.getQueryData(["interpreters"]);
      const prevDetail = queryClient.getQueryData(["interpreter", id]);

      queryClient.setQueryData(["interpreters"], (old = []) =>
        Array.isArray(old)
          ? old.map((x) => (x._id === id ? { ...x, ...payload } : x))
          : old,
      );

      queryClient.setQueryData(["interpreter", id], (old) => ({
        ...(old || {}),
        ...payload,
      }));

      return { prevList, prevDetail };
    },

    onError: (_err, _payload, ctx) => {
      if (ctx?.prevList) queryClient.setQueryData(["interpreters"], ctx.prevList);
      if (ctx?.prevDetail) queryClient.setQueryData(["interpreter", id], ctx.prevDetail);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["interpreters"] });
      queryClient.invalidateQueries({ queryKey: ["interpreter", id] });
      navigate("/admin/interpreters");
    },
  });

  const onSubmit = (data) => {
    // ✅ Build payload WITHOUT any date fields
    const payload = {
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email,
      is_active: Boolean(data.is_active),
      type: data.type,

      address: {
        country: data.address?.country,
        city: data.address?.city,
        province: data.address?.province,
        postal_code: data.address?.postal_code,
      },

      languages: (data.languages || []).map((l) => ({
        native: l.native,
        target: l.target,
      })),

      performance: {
        professionalism: Number(data.performance?.professionalism ?? 0),
        accuracy: Number(data.performance?.accuracy ?? 0),
      },

      badges: (data.badges || []).length
        ? data.badges
            .map((b) => ({
              badge_name: (b.badge_name || "").trim(),
              // ❌ no date_attained
            }))
            .filter((b) => b.badge_name)
        : undefined,

      calls: (data.calls || []).length
        ? data.calls
            .map((c) => ({
              ...(c.call_id ? { call_id: String(c.call_id) } : {}),
              // ❌ no call_date

              client_id: String(c.client_id || ""),
              start_time: String(c.start_time || ""),
              mins: Number(c.mins),
              rate_per_min: Number(c.rate_per_min),
              pay: Number(c.pay),
              status: String(c.status || ""),
              billable: String(c.billable || ""),
              dropped: String(c.dropped || ""),
              service_type: String(c.service_type || ""),

              ...(c.interpreter_comments
                ? { interpreter_comments: String(c.interpreter_comments) }
                : {}),
              ...(c.client_feedback
                ? { client_feedback: String(c.client_feedback) }
                : {}),
              ...(c.call_rating_by_client !== "" &&
              c.call_rating_by_client !== undefined
                ? { call_rating_by_client: Number(c.call_rating_by_client) }
                : {}),
            }))
            .filter((x) => x.client_id)
        : undefined,
    };

    Object.keys(payload).forEach((k) => payload[k] === undefined && delete payload[k]);

    patchMutation.mutate(payload);
  };

  const inputStyle = {
    width: "100%",
    padding: 8,
    borderRadius: 4,
    border: "1px solid #ccc",
  };
  const labelStyle = { display: "block", marginBottom: 4 };
  const errorStyle = { color: "red", fontSize: 10 };

  if (!token) return <p>Please login again (token missing).</p>;
  if (isLoading) return <p>Loading interpreter...</p>;
  if (error) return <p>An error occurred - {error.message}</p>;

  return (
    <div
      style={{
        maxWidth: 820,
        margin: "2rem auto",
        padding: "2rem",
        background: "#fff",
        borderRadius: 8,
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        Edit Interpreter
      </h2>

      {patchMutation.isError && (
        <div style={{ marginBottom: 12, color: "#b42318", fontWeight: 700 }}>
          Update failed: {patchMutation.error.message}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Basic */}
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

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              style={inputStyle}
            />
            {errors.email && (
              <span style={errorStyle}>{errors.email.message}</span>
            )}
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Interpreter Type</label>
            <input
              {...register("type", { required: "Type is required" })}
              style={inputStyle}
            />
            {errors.type && (
              <span style={errorStyle}>{errors.type.message}</span>
            )}
          </div>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={labelStyle}>Active</label>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input type="checkbox" {...register("is_active")} />
            <span>Available for work</span>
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
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>City</label>
            <input
              {...register("address.city", { required: "City is required" })}
              style={inputStyle}
            />
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Province</label>
            <input
              {...register("address.province", { required: "Province is required" })}
              style={inputStyle}
            />
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Postal Code</label>
            <input
              {...register("address.postal_code", {
                required: "Postal code is required",
              })}
              style={inputStyle}
            />
          </div>
        </div>

        {/* Languages */}
        <h3 style={{ marginTop: 16 }}>Languages</h3>
        {languageFields.map((f, index) => (
          <div
            key={f.id}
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
                  required: "Native is required",
                })}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Target</label>
              <input
                {...register(`languages.${index}.target`, {
                  required: "Target is required",
                })}
                style={inputStyle}
              />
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
            <label style={labelStyle}>Professionalism</label>
            <input
              type="number"
              min="0"
              max="100"
              step="1"
              {...register("performance.professionalism", { valueAsNumber: true })}
              style={inputStyle}
            />
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Accuracy</label>
            <input
              type="number"
              min="0"
              max="100"
              step="1"
              {...register("performance.accuracy", { valueAsNumber: true })}
              style={inputStyle}
            />
          </div>
        </div>

        {/* Badges */}
        <h3 style={{ marginTop: 16 }}>Badges (Optional)</h3>
        {badgeFields.map((f, index) => (
          <div
            key={f.id}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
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
          onClick={() => appendBadge({ badge_name: "" })}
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

        {/* Calls */}
        <h3 style={{ marginTop: 16 }}>Calls (Optional)</h3>
        {callFields.map((f, index) => (
          <div
            key={f.id}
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
              </div>
              <div>
                <label style={labelStyle}>Service Type</label>
                <input
                  {...register(`calls.${index}.service_type`, {
                    required: "service_type is required",
                  })}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Start Time</label>
                <input
                  {...register(`calls.${index}.start_time`, {
                    required: "start_time is required",
                  })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Minutes</label>
                <input
                  type="number"
                  {...register(`calls.${index}.mins`, { valueAsNumber: true })}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Rate per Min</label>
                <input
                  type="number"
                  step="0.01"
                  {...register(`calls.${index}.rate_per_min`, {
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
                  {...register(`calls.${index}.pay`, { valueAsNumber: true })}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Status</label>
                <input {...register(`calls.${index}.status`)} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Billable (yes/no)</label>
                <input
                  {...register(`calls.${index}.billable`)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Dropped (yes/no)</label>
                <input
                  {...register(`calls.${index}.dropped`)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Client Rating</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  {...register(`calls.${index}.call_rating_by_client`)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Call ID</label>
                <input {...register(`calls.${index}.call_id`)} style={inputStyle} />
              </div>
            </div>

            <div style={{ marginTop: 12 }}>
              <label style={labelStyle}>Interpreter Comments</label>
              <textarea
                rows={2}
                {...register(`calls.${index}.interpreter_comments`)}
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>

            <div style={{ marginTop: 12 }}>
              <label style={labelStyle}>Client Feedback</label>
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
            disabled={patchMutation.isPending}
            style={{
              flex: 1,
              padding: 10,
              background: "#1976d2",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              fontWeight: "bold",
              fontSize: 16,
              opacity: patchMutation.isPending ? 0.7 : 1,
              cursor: patchMutation.isPending ? "not-allowed" : "pointer",
            }}
          >
            {patchMutation.isPending ? "Saving..." : "Update Interpreter"}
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

        {!isDirty && (
          <p style={{ marginTop: 10, color: "#666", fontSize: 12 }}>
            No changes yet.
          </p>
        )}
      </form>
    </div>
  );
}