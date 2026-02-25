// InterpreterDetails.jsx
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const apiURL = "https://nestjs-backend-api-wotz.onrender.com";

const InterpreterDetails = () => {
  const { interpreterId } = useParams();

  const fetchInterpreterDetails = async () => {
    const response = await fetch(`${apiURL}/interpreters/${interpreterId}`);
    if (!response.ok) throw new Error("Failed to load interpreter details");
    return response.json();
  };

  const {
    data: interpreter,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["interpreterDetails", interpreterId],
    queryFn: fetchInterpreterDetails,
    enabled: !!interpreterId, // ✅ FIXED
  });

  if (isLoading) {
    return (
      <div style={{ padding: "1.5rem" }}>Loading interpreter details...</div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "1.5rem" }}>
        Error loading interpreter details: {error.message}
      </div>
    );
  }

  if (!interpreter) {
    return <div style={{ padding: "1.5rem" }}>No interpreter data found.</div>;
  }

  // ✅ Safe fallbacks for key differences
  const firstName = interpreter.first_name || interpreter.firstName || "-";
  const lastName = interpreter.last_name || interpreter.lastName || "-";
  const email = interpreter.email || "-";
  const interpreterCode =
    interpreter.interpreter_id || interpreter.interpreterId || "-"; // ✅ RENAMED
  const isActive =
    typeof interpreter.is_active === "boolean"
      ? interpreter.is_active
      : interpreter.isActive;
  const type = interpreter.type || "-";
  const dateJoined = interpreter.date_joined || interpreter.dateJoined || "-";

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
        padding: "2rem",
        margin: "2rem auto",
        maxWidth: 900,
        border: "1px solid #f0f0f0",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "1.5rem" }}>
        <h2
          style={{
            fontSize: "1.8rem",
            fontWeight: 800,
            marginBottom: "0.35rem",
          }}
        >
          Interpreter Details
        </h2>
        <p style={{ margin: 0, color: "#667085", fontSize: 14 }}>
          Viewing full interpreter record
        </p>
      </div>

      {/* Top summary */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem",
          borderRadius: 12,
          background: "#f7f9fc",
          border: "1px solid #eef2f7",
          marginBottom: "1.5rem",
        }}
      >
        <div>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#101828" }}>
            {firstName} {lastName}
          </div>
          <div style={{ color: "#475467", fontSize: 14 }}>{email}</div>
        </div>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <span
            style={{
              padding: "6px 10px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              border: "1px solid #e6e8ec",
              background: "#fff",
            }}
          >
            ID: {interpreterCode}
          </span>

          <span
            style={{
              padding: "6px 10px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              border: "1px solid #e6e8ec",
              background: isActive ? "#ecfdf3" : "#fef3f2",
              color: isActive ? "#027a48" : "#b42318",
            }}
          >
            {isActive ? "Active" : "Inactive"}
          </span>

          <span
            style={{
              padding: "6px 10px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              border: "1px solid #e6e8ec",
              background: "#fff",
            }}
          >
            Type: {type}
          </span>
        </div>
      </div>

      {/* Body content */}
      <div style={{ lineHeight: 1.8, color: "#101828" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
          }}
        >
          <Info label="Database _id" value={interpreter._id} />
          <Info label="Interpreter ID" value={interpreterCode} />
          <Info label="First Name" value={firstName} />
          <Info label="Last Name" value={lastName} />
          <Info label="Email" value={email} />
          <Info label="Date Joined" value={dateJoined} />
        </div>

        {/* Address */}
        <Section title="Address">
          {interpreter.address ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              <Info label="Country" value={interpreter.address.country} />
              <Info label="City" value={interpreter.address.city} />
              <Info label="Province" value={interpreter.address.province} />
              <Info
                label="Postal Code"
                value={interpreter.address.postal_code}
              />
            </div>
          ) : (
            <Muted>No address for this interpreter</Muted>
          )}
        </Section>

        {/* Languages */}
        <Section title="Languages">
          {Array.isArray(interpreter.languages) &&
          interpreter.languages.length ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              {interpreter.languages.map((l, idx) => (
                <div
                  key={idx}
                  style={{
                    border: "1px solid #eef2f7",
                    borderRadius: 10,
                    padding: "10px 12px",
                    background: "#fff",
                  }}
                >
                  <div
                    style={{ fontSize: 12, color: "#667085", fontWeight: 700 }}
                  >
                    Native → Target
                  </div>
                  <div style={{ fontWeight: 800 }}>
                    {l?.native || "-"} → {l?.target || "-"}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Muted>No languages found.</Muted>
          )}
        </Section>

        {/* Badges */}
        <Section title="Badges">
          {Array.isArray(interpreter.badges) && interpreter.badges.length ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              {interpreter.badges.map((b, idx) => (
                <div
                  key={idx}
                  style={{
                    border: "1px solid #eef2f7",
                    borderRadius: 10,
                    padding: "10px 12px",
                    background: "#fff",
                  }}
                >
                  <div style={{ fontWeight: 800 }}>{b?.badge_name || "-"}</div>
                  <div style={{ fontSize: 13, color: "#475467" }}>
                    Date attained: {b?.date_attained || "-"}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Muted>No badges found.</Muted>
          )}
        </Section>

        {/* Performance */}
        <Section title="Performance">
          {interpreter.performance ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              <Info
                label="Professionalism"
                value={interpreter.performance.professionalism}
              />
              <Info label="Accuracy" value={interpreter.performance.accuracy} />
            </div>
          ) : (
            <Muted>No performance data found.</Muted>
          )}
        </Section>

        {/* Calls */}
        <Section
          title={`Calls (${Array.isArray(interpreter.calls) ? interpreter.calls.length : 0})`}
        >
          {Array.isArray(interpreter.calls) && interpreter.calls.length ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {interpreter.calls.map((c, idx) => (
                <div
                  key={idx}
                  style={{
                    border: "1px solid #eef2f7",
                    borderRadius: 12,
                    padding: "12px",
                    background: "#fff",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ fontWeight: 900 }}>
                      {c?.call_id || "-"}{" "}
                      <span style={{ fontWeight: 600, color: "#667085" }}>
                        ({c?.service_type || "-"})
                      </span>
                    </div>
                    <div style={{ fontSize: 13, color: "#475467" }}>
                      {c?.call_date || "-"} • {c?.start_time || "-"}
                    </div>
                  </div>

                  <div
                    style={{
                      marginTop: 6,
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr 1fr",
                      gap: "10px",
                    }}
                  >
                    <Mini label="Client ID" value={c?.client_id} />
                    <Mini label="Minutes" value={c?.mins} />
                    <Mini label="Pay" value={c?.pay} />
                    <Mini label="Billable" value={c?.billable} />
                    <Mini label="Dropped" value={c?.dropped} />
                    <Mini label="Rating" value={c?.call_rating_by_client} />
                  </div>

                  <div style={{ marginTop: 8, fontSize: 13, color: "#475467" }}>
                    <strong>Status:</strong> {c?.status || "-"}
                  </div>

                  {c?.client_feedback ? (
                    <div
                      style={{ marginTop: 6, fontSize: 13, color: "#475467" }}
                    >
                      <strong>Client feedback:</strong> {c.client_feedback}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          ) : (
            <Muted>No calls found.</Muted>
          )}
        </Section>
      </div>
    </div>
  );
};

function Section({ title, children }) {
  return (
    <div style={{ marginTop: "1.6rem" }}>
      <div
        style={{
          fontSize: 14,
          fontWeight: 900,
          color: "#344054",
          marginBottom: 10,
        }}
      >
        {title}
      </div>
      {children}
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div
      style={{
        border: "1px solid #eef2f7",
        borderRadius: 10,
        padding: "10px 12px",
        background: "#fff",
      }}
    >
      <div style={{ fontSize: 12, color: "#667085", fontWeight: 800 }}>
        {label}
      </div>
      <div style={{ fontSize: 14, fontWeight: 800 }}>{value ?? "-"}</div>
    </div>
  );
}

function Mini({ label, value }) {
  return (
    <div
      style={{
        background: "#f7f9fc",
        borderRadius: 10,
        padding: "8px 10px",
        border: "1px solid #eef2f7",
      }}
    >
      <div style={{ fontSize: 11, color: "#667085", fontWeight: 800 }}>
        {label}
      </div>
      <div style={{ fontSize: 13, fontWeight: 900, color: "#101828" }}>
        {value ?? "-"}
      </div>
    </div>
  );
}

function Muted({ children }) {
  return <div style={{ color: "#667085", fontSize: 14 }}>{children}</div>;
}

export default InterpreterDetails;
