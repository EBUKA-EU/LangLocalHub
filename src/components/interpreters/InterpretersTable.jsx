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

const cellClass = "px-2 py-2.5";
const actionClass =
  "cursor-pointer rounded px-2 py-1 text-white disabled:cursor-not-allowed disabled:bg-gray-400";

// Helper to list native and target languages from an array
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
    <div className="mx-auto mt-6 max-w-5xl rounded-lg bg-white p-4 shadow-md sm:p-8">
      {isAdmin && (
        <div className="mb-4 flex justify-end">
          <button
            type="button"
            onClick={() => navigate("/admin/interpreters/add")}
            className="cursor-pointer rounded bg-blue-600 px-5 py-1.5 text-sm font-bold text-white hover:bg-blue-700"
          >
            + Add Interpreter
          </button>
        </div>
      )}

      {deleteMutation.isError && (
        <div role="alert" className="mb-3 font-bold text-red-700">
          Delete failed: {deleteMutation.error.message}
        </div>
      )}

      {/* Scrolls sideways on narrow screens */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-2 py-3">First Name</th>
              <th className="px-2 py-3">Last Name</th>
              {isAdmin && <th className="px-2 py-3">Email</th>}
              <th className="px-2 py-3">Native</th>
              <th className="px-2 py-3">Target</th>
              <th className="px-2 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {interpreters.map((i) => {
              const { natives, targets } = getNativeTargets(i.languages);
              const name = `${i.first_name} ${i.last_name}`;
              const isDeleting =
                deleteMutation.isPending && deleteMutation.variables === i._id;

              return (
                <tr
                  key={i._id}
                  className={`border-b border-gray-200 odd:bg-gray-50 ${
                    isDeleting ? "opacity-60" : ""
                  }`}
                >
                  <td className={cellClass}>{i.first_name}</td>
                  <td className={cellClass}>{i.last_name}</td>
                  {isAdmin && <td className={cellClass}>{i.email}</td>}
                  <td className={cellClass}>{natives}</td>
                  <td className={cellClass}>{targets}</td>
                  <td className={cellClass}>
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        title="Details"
                        aria-label={`Details of ${name}`}
                        onClick={() => navigate(`/admin/interpreters/${i._id}`)}
                        className={`${actionClass} bg-gray-500 hover:bg-gray-600`}
                      >
                        <FontAwesomeIcon icon={faCircleInfo} />
                      </button>

                      {isAdmin && (
                        <>
                          <button
                            type="button"
                            title="Edit"
                            aria-label={`Edit ${name}`}
                            onClick={() =>
                              navigate(`/admin/interpreters/${i._id}/edit`)
                            }
                            className={`${actionClass} bg-blue-600 hover:bg-blue-700`}
                          >
                            <FontAwesomeIcon icon={faPenToSquare} />
                          </button>

                          <button
                            type="button"
                            title="Delete"
                            aria-label={`Delete ${name}`}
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
                            className={`${actionClass} bg-red-600 hover:bg-red-700`}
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
                <td colSpan={isAdmin ? 6 : 5} className="p-4 text-gray-600">
                  No interpreters found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
