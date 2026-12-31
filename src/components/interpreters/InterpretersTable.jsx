// Table of interpreters with actions and language summary
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthContext } from "../../context/AuthContext";
import { apiFetch } from "../../api/apiClient";
import {
  faCircleInfo,
  faPenToSquare,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";


// Helper to extract unique native and target languages from an array
function getNativeTargets(languages) {
  if (!Array.isArray(languages)) return { natives: "-", targets: "-" };

  const natives = (languages.map((language) => language?.native));
  const targets = (languages.map((language) => language?.target));

  return {
    natives: natives.length ? natives.join(", ") : "-",
    targets: targets.length ? targets.join(", ") : "-",
  };
}

export default function InterpreterTable() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { token, isAdmin } = useAuthContext();

  // Fetch interpreters from the API
  const {
    data: interpreters = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["interpreters"],
    queryFn: () => apiFetch("/interpreters", { token }),
    //enabled: !!token, // Only run if token is present
  });

  // Mutation for deleting an interpreter
  const deleteMutation = useMutation({
    mutationFn: (id) =>
      apiFetch(`/interpreters/${id}`, { method: "DELETE", token }),

    // Remove interpreter from UI immediately on success
    onSuccess: (_data, id) => {
      queryClient.setQueryData(["interpreters"], (old = []) =>
        Array.isArray(old) ? old.filter((x) => x._id !== id) : old,
      );
    },
  });

  // Handle loading, error, and missing token states
  //if (!token) return <p>Please login again (token missing).</p>;
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>An error occurred - {error.message}</p>;

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        padding: "2rem",
        margin: "2rem auto",
        maxWidth: 1100,
      }}
    >
      {isAdmin && (
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: "1rem",
          }}
        >
          <button
            style={{
              padding: "0.4rem 1.2rem",
              background: "#1976d2",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              fontWeight: "bold",
              fontSize: 15,
              cursor: "pointer",
            }}
            onClick={() => navigate("/admin/interpreters/add")}
          >
            + Add Interpreter
          </button>
        </div>
      )}

      {deleteMutation.isError && (
        <div style={{ marginBottom: 12, color: "#b42318", fontWeight: 700 }}>
          Delete failed: {deleteMutation.error.message}
        </div>
      )}

      <table
        style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}
      >
        <thead>
          <tr style={{ background: "#f5f7fa" }}>
            <th style={{ textAlign: "left", padding: "12px 8px" }}>
              First Name
            </th>
            <th style={{ textAlign: "left", padding: "12px 8px" }}>
              Last Name
            </th>
            {isAdmin && (
              <th style={{ textAlign: "left", padding: "12px 8px" }}>Email</th>
            )}
            <th style={{ textAlign: "left", padding: "12px 8px" }}>Native</th>
            <th style={{ textAlign: "left", padding: "12px 8px" }}>Target</th>
            <th style={{ textAlign: "center", padding: "12px 8px" }}>
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {interpreters.map((i, idx) => {
            const { natives, targets } = getNativeTargets(i.languages);
            const isDeleting =
              deleteMutation.isPending && deleteMutation.variables === i._id;

            return (
              <tr
                key={i._id}
                style={{
                  background: idx % 2 === 0 ? "#fafbfc" : "#fff",
                  opacity: isDeleting ? 0.6 : 1,
                }}
              >
                <td
                  style={{
                    padding: "10px 8px",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {i.first_name || i.firstName}
                </td>
                <td
                  style={{
                    padding: "10px 8px",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {i.last_name || i.lastName}
                </td>
                {isAdmin && (
                  <td
                    style={{
                      padding: "10px 8px",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    {i.email}
                  </td>
                )}
                <td
                  style={{
                    padding: "10px 8px",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {natives}
                </td>
                <td
                  style={{
                    padding: "10px 8px",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {targets}
                </td>

                <td
                  style={{
                    padding: "10px 8px",
                    borderBottom: "1px solid #eee",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: "8px",
                    }}
                  >
                    <button
                      style={{
                        padding: "4px 8px",
                        background: "#6c757d",
                        color: "#fff",
                        border: "none",
                        borderRadius: 4,
                        cursor: "pointer",
                      }}
                      title="Details"
                      onClick={() => navigate(`/admin/interpreters/${i._id}`)}
                    >
                      <FontAwesomeIcon icon={faCircleInfo} />
                    </button>

                    {isAdmin && (
                      <>
                        <button
                          style={{
                            padding: "4px 8px",
                            background: "#1976d2",
                            color: "#fff",
                            border: "none",
                            borderRadius: 4,
                            cursor: "pointer",
                          }}
                          title="Edit"
                          onClick={() =>
                            navigate(`/admin/interpreters/${i._id}/edit`)
                          }
                        >
                          <FontAwesomeIcon icon={faPenToSquare} />
                        </button>

                        <button
                          style={{
                            padding: "4px 8px",
                            background: isDeleting ? "#999" : "#d32f2f",
                            color: "#fff",
                            border: "none",
                            borderRadius: 4,
                            cursor: isDeleting ? "not-allowed" : "pointer",
                          }}
                          title="Delete"
                          disabled={isDeleting}
                          onClick={() => {
                            if (
                              window.confirm(
                                "Are you sure you want to delete this interpreter?",
                              )
                            ) {
                              deleteMutation.mutate(i._id);
                            }
                          }}
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}

          {!interpreters.length && (
            <tr>
              <td colSpan={isAdmin ? 6 : 5} style={{ padding: "16px", color: "#666" }}>
                No interpreters found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
