import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useAuthContext } from "../../context/useAuthContext";
import { apiFetch } from "../../api/apiClient";
import { usePageTitle } from "../../pages/usePageTitle";

// Helper to format date/time values for display
function formatDateTime(value) {
  if (!value) return "-";
  try {
    const dateObject = new Date(value);
    if (Number.isNaN(dateObject.getTime())) return String(value);
    return dateObject.toLocaleString();
  } catch {
    return String(value);
  }
}

export default function InterpreterDetails() {
  usePageTitle("Interpreter details");
  const navigate = useNavigate();
  const { interpreterId } = useParams();
  const { token, isAdmin } = useAuthContext();

  // Fetch interpreter details from the API
  const {
    data: interpreterRecord,
    isLoading,
    error,
  } = useQuery({
    // The edit page uses the same key, so a saved change shows here too
    queryKey: ["interpreter", interpreterId],
    queryFn: () => apiFetch(`/interpreters/${interpreterId}`, { token }),
    enabled: !!interpreterId && !!token,
  });

  // Handle missing token
  if (!token) {
    return (
      <div className="mx-auto mt-4 max-w-5xl lg:mt-0 lg:p-6">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <p className="text-sm text-gray-700">
            Please login again (token missing).
          </p>
        </div>
      </div>
    );
  }

  // Handle loading state
  if (isLoading) {
    return (
      <div className="mx-auto mt-4 max-w-5xl lg:mt-0 lg:p-6">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <p className="text-sm text-gray-700">
            Loading interpreter details...
          </p>
        </div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="mx-auto mt-4 max-w-5xl lg:mt-0 lg:p-6">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          Error loading interpreter details: {error.message}
        </div>
      </div>
    );
  }

  // Handle missing data
  if (!interpreterRecord) {
    return (
      <div className="mx-auto mt-4 max-w-5xl lg:mt-0 lg:p-6">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <p className="text-sm text-gray-700">No interpreter data found.</p>
        </div>
      </div>
    );
  }

  // Safe fallbacks for naming differences
  const firstName =
    interpreterRecord.first_name || interpreterRecord.firstName || "-";
  const lastName =
    interpreterRecord.last_name || interpreterRecord.lastName || "-";
  const email = interpreterRecord.email || "-";
  const interpreterCode =
    interpreterRecord.interpreter_id || interpreterRecord.interpreterId || "-";
  const isActive =
    typeof interpreterRecord.is_active === "boolean"
      ? interpreterRecord.is_active
      : Boolean(interpreterRecord.isActive);
  const interpreterType = interpreterRecord.type || "-";
  const dateJoinedRaw =
    interpreterRecord.date_joined || interpreterRecord.dateJoined || "-";
  const dateJoined =
    dateJoinedRaw === "-" ? "-" : formatDateTime(dateJoinedRaw);
  const numberOfCalls = Array.isArray(interpreterRecord.calls)
    ? interpreterRecord.calls.length
    : 0;

  return (
    <div className="mx-auto mt-4 max-w-5xl lg:mt-0 lg:p-6">
      <div className="rounded-2xl bg-white p-4 sm:p-8 shadow-sm ring-1 ring-gray-200">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Interpreter Details
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {isAdmin
                ? "Viewing full interpreter record"
                : "Viewing public profile"}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center min-h-11 justify-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-600/30 lg:min-h-0"
            >
              Back
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() =>
                  navigate(`/admin/interpreters/${interpreterRecord._id}/edit`)
                }
                className="inline-flex items-center min-h-11 justify-center rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/30 lg:min-h-0"
              >
                Edit
              </button>
            )}
          </div>
        </div>
        {/* Top summary */}
        <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 wrap-anywhere">
              <div className="text-lg font-bold text-gray-900">
                {firstName} {lastName}
              </div>
              {isAdmin && <div className="text-sm text-gray-600">{email}</div>}
            </div>
            <div className="flex flex-wrap gap-2">
              {isAdmin && (
                <span className="inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-gray-700">
                  ID: {interpreterCode}
                </span>
              )}
              <span
                className={[
                  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
                  isActive
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-red-200 bg-red-50 text-red-700",
                ].join(" ")}
              >
                {isActive ? "Active" : "Inactive"}
              </span>
              <span className="inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-gray-700">
                Type: {interpreterType}
              </span>
            </div>
          </div>
        </div>
        {/* Grid info */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <InfoCard label="Database _id" value={interpreterRecord._id} />
          {isAdmin && (
            <InfoCard label="Interpreter ID" value={interpreterCode} />
          )}
          <InfoCard label="First Name" value={firstName} />
          <InfoCard label="Last Name" value={lastName} />
          {isAdmin && <InfoCard label="Email" value={email} />}
          <InfoCard label="Date Joined" value={dateJoined} />
        </div>
        {/* Address (the backend sends it to admins only) */}
        {isAdmin && (
          <Section title="Address">
            {interpreterRecord.address ? (
              <div className="grid grid-cols-2 gap-3">
                <InfoCard
                  label="Country"
                  value={interpreterRecord.address.country}
                />
                <InfoCard label="City" value={interpreterRecord.address.city} />
                <InfoCard
                  label="Province"
                  value={interpreterRecord.address.province}
                />
                <InfoCard
                  label="Postal Code"
                  value={interpreterRecord.address.postal_code}
                />
              </div>
            ) : (
              <MutedText>No address for this interpreter</MutedText>
            )}
          </Section>
        )}
        {/* Languages */}
        <Section title="Languages">
          {Array.isArray(interpreterRecord.languages) &&
          interpreterRecord.languages.length ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {interpreterRecord.languages.map(
                (languagePair, languageIndex) => (
                  <div
                    key={`${languagePair?.native}-${languagePair?.target}-${languageIndex}`}
                    className="rounded-xl border border-gray-200 bg-white p-4"
                  >
                    <div className="text-xs font-semibold text-gray-500">
                      Native → Target
                    </div>
                    <div className="mt-1 text-sm font-bold text-gray-900">
                      {languagePair?.native || "-"} →{" "}
                      {languagePair?.target || "-"}
                    </div>
                  </div>
                ),
              )}
            </div>
          ) : (
            <MutedText>No languages found.</MutedText>
          )}
        </Section>
        {/* Badges */}
        <Section title="Badges">
          {Array.isArray(interpreterRecord.badges) &&
          interpreterRecord.badges.length ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {interpreterRecord.badges.map((badgeItem, badgeIndex) => (
                <div
                  key={`${badgeItem?.badge_name}-${badgeIndex}`}
                  className="rounded-xl border border-gray-200 bg-white p-4"
                >
                  <div className="text-sm font-bold text-gray-900">
                    {badgeItem?.badge_name || "-"}
                  </div>
                  <div className="mt-1 text-sm text-gray-600">
                    Date attained:{" "}
                    {badgeItem?.date_attained
                      ? formatDateTime(badgeItem.date_attained)
                      : "-"}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <MutedText>No badges found.</MutedText>
          )}
        </Section>
        {/* Performance */}
        <Section title="Performance">
          {interpreterRecord.performance ? (
            <div className="grid grid-cols-2 gap-3">
              <InfoCard
                label="Professionalism"
                value={interpreterRecord.performance.professionalism}
              />
              <InfoCard
                label="Accuracy"
                value={interpreterRecord.performance.accuracy}
              />
            </div>
          ) : (
            <MutedText>No performance data found.</MutedText>
          )}
        </Section>
        {/* Calls (the backend sends them to admins only) */}
        {isAdmin && (
          <Section title={`Calls (${numberOfCalls})`}>
            {Array.isArray(interpreterRecord.calls) &&
            interpreterRecord.calls.length ? (
              <div className="space-y-3">
                {interpreterRecord.calls.map((callItem, callIndex) => (
                  <div
                    key={`${callItem?.call_id || "call"}-${callIndex}`}
                    className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="text-sm font-extrabold text-gray-900">
                        {callItem?.call_id || "-"}{" "}
                        <span className="font-semibold text-gray-500">
                          ({callItem?.service_type || "-"})
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {callItem?.call_date
                          ? formatDateTime(callItem.call_date)
                          : "-"}{" "}
                        • {callItem?.start_time || "-"}
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      <MiniCard label="Client ID" value={callItem?.client_id} />
                      <MiniCard label="Minutes" value={callItem?.mins} />
                      <MiniCard label="Pay" value={callItem?.pay} />
                      <MiniCard label="Billable" value={callItem?.billable} />
                      <MiniCard label="Dropped" value={callItem?.dropped} />
                      <MiniCard
                        label="Rating"
                        value={callItem?.call_rating_by_client}
                      />
                    </div>
                    <div className="mt-3 text-sm text-gray-700">
                      <span className="font-semibold">Status:</span>{" "}
                      {callItem?.status || "-"}
                    </div>
                    {callItem?.client_feedback ? (
                      <div className="mt-2 text-sm text-gray-700">
                        <span className="font-semibold">Client feedback:</span>{" "}
                        {callItem.client_feedback}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : (
              <MutedText>No calls found.</MutedText>
            )}
          </Section>
        )}
      </div>
    </div>
  );
}

// Section component for grouping details
function Section({ title, children }) {
  return (
    <div className="mt-8">
      <div className="mb-3 text-sm font-extrabold text-gray-700">{title}</div>
      {children}
    </div>
  );
}

// InfoCard for displaying a label and value
function InfoCard({ label, value }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="text-xs font-extrabold text-gray-500">{label}</div>
      <div className="mt-1 text-sm font-bold text-gray-900 wrap-anywhere">
        {value ?? "-"}
      </div>
    </div>
  );
}

// MiniCard for call details
function MiniCard({ label, value }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
      <div className="text-[11px] font-extrabold text-gray-500">{label}</div>
      <div className="mt-1 text-sm font-extrabold text-gray-900 wrap-anywhere">
        {value ?? "-"}
      </div>
    </div>
  );
}

// MutedText for subtle messages
function MutedText({ children }) {
  return <div className="text-sm text-gray-500">{children}</div>;
}
