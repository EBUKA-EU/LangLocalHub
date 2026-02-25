import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const apiURL = "https://nestjs-backend-api-wotz.onrender.com";

export default function InterpreterDetails() {
  const { interpreterId } = useParams();

  const fetchInterpreterDetails = async () => {
    const response = await fetch(`${apiURL}/interpreters/${interpreterId}`);
    if (!response.ok) throw new Error("Failed to fetch interpreter details");
    return response.json();
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["interpreterDetails", interpreterId],
    queryFn: fetchInterpreterDetails,
  });

  if (isLoading) return <div>Loading interpreter details...</div>;
  if (error)
    return <div>Error loading interpreter details: {error.message}</div>;

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        padding: "2rem",
        margin: "2rem auto",
        maxWidth: 900,
      }}
    >
      <h2
        style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}
      >
        Interpreter Details (Raw)
      </h2>

      <div style={{ marginBottom: "1rem", color: "#555" }}>
        This is the complete interpreter object exactly as returned by the
        backend.
      </div>

      <pre
        style={{
          background: "#0b1020",
          color: "#e6edf3",
          padding: "1rem",
          borderRadius: 8,
          overflowX: "auto",
          fontSize: 13,
          lineHeight: 1.5,
        }}
      >
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
