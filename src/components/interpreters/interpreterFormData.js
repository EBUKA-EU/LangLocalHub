// Converts interpreter data between the backend's format and the form's

export const emptyLanguage = { native: "", target: "" };
export const emptyBadge = { badge_name: "" };
export const emptyCall = {
  client_id: "",
  service_type: "",
  start_time: "",
  status: "",
  mins: 0,
  rate_per_min: 0,
  pay: 0,
  billable: "yes",
  dropped: "no",
  call_rating_by_client: "",
  interpreter_comments: "",
  client_feedback: "",
};

const toCallValues = (call) => ({
  call_id: call.call_id ?? "",
  client_id: call.client_id ?? "",
  service_type: call.service_type ?? "",
  start_time: call.start_time ?? "",
  status: call.status ?? "",
  mins: call.mins ?? 0,
  rate_per_min: call.rate_per_min ?? 0,
  pay: call.pay ?? 0,
  // The dropdowns only offer lower-case "yes" and "no"
  billable: (call.billable ?? "yes").trim().toLowerCase(),
  dropped: (call.dropped ?? "no").trim().toLowerCase(),
  call_rating_by_client: call.call_rating_by_client ?? "",
  interpreter_comments: call.interpreter_comments ?? "",
  client_feedback: call.client_feedback ?? "",
});

// Starting values for the form; call without a record for a new interpreter
export function toFormValues(record = {}) {
  return {
    first_name: record.first_name ?? "",
    last_name: record.last_name ?? "",
    email: record.email ?? "",
    type: record.type ?? "",
    is_active: record.is_active ?? true,
    address: {
      country: record.address?.country ?? "",
      city: record.address?.city ?? "",
      province: record.address?.province ?? "",
      postal_code: record.address?.postal_code ?? "",
    },
    languages: record.languages?.length
      ? record.languages.map(({ native, target }) => ({ native, target }))
      : [emptyLanguage],
    performance: {
      professionalism: record.performance?.professionalism ?? 0,
      accuracy: record.performance?.accuracy ?? 0,
    },
    badges: (record.badges ?? []).map(({ badge_name }) => ({ badge_name })),
    calls: (record.calls ?? []).map(toCallValues),
  };
}

const toCallPayload = ({
  call_id,
  call_rating_by_client,
  interpreter_comments,
  client_feedback,
  ...requiredFields
}) => ({
  ...requiredFields,
  // The backend matches existing calls by ID, and creates one for new calls
  ...(call_id && { call_id }),
  ...(Number.isFinite(call_rating_by_client) && { call_rating_by_client }),
  ...(interpreter_comments && { interpreter_comments }),
  ...(client_feedback && { client_feedback }),
});

// Request body for the backend. Dates are left out because the backend sets them.
// Badges and calls are always sent: an empty list removes every entry.
export function toPayload(values) {
  return { ...values, calls: values.calls.map(toCallPayload) };
}
