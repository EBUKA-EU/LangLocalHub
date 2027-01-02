// Table of interpreters with actions and language summary
import { useNavigate, useSearchParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthContext } from "../../context/useAuthContext";
import { apiFetch } from "../../api/apiClient";
import { cardTable } from "../layouts/cardTable";
import { usePageTitle } from "../../pages/usePageTitle";
import {
  faCircleInfo,
  faPenToSquare,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

const actionClass =
  "flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded px-2 py-1 text-white xl:h-8 xl:min-h-0 xl:flex-none disabled:cursor-not-allowed disabled:bg-gray-400";

// Helper to list native and target languages from an array
function getNativeTargets(languages) {
  if (!Array.isArray(languages)) return { natives: "-", targets: "-" };

  const natives = languages.map((language) => language?.native);
  const targets = languages.map((language) => language?.target);

  return {
    natives: natives.length ? natives.join(", ") : "-",
    targets: targets.length ? targets.join(", ") : "-",
  };
}

// Ignores capitals and accents, so "jose" finds "José"
const simplify = (text) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

// True if every searched word is in the person's name, email or languages
function matchesSearch(interpreter, search) {
  const { first_name, last_name, email, languages } = interpreter;
  const { natives, targets } = getNativeTargets(languages);
  const text = simplify(
    [first_name, last_name, email, natives, targets].join(" "),
  );
  return simplify(search)
    .split(/\s+/)
    .every((word) => text.includes(word));
}

export default function InterpreterTable() {
  usePageTitle("Interpreters");
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { token, isAdmin } = useAuthContext();
  // Kept in the address, so the Back button returns to the same results
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";

  // Fetch interpreters from the API
  const {
    data: interpreters = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["interpreters"],
    queryFn: () => apiFetch("/interpreters", { token }),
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
      queryClient.removeQueries({ queryKey: ["interpreter", id] });
    },
  });

  // Handle loading and error states
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>An error occurred - {error.message}</p>;

  const shownInterpreters = interpreters.filter((i) =>
    matchesSearch(i, search),
  );

  return (
    <div className={cardTable.wrapper}>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          aria-label="Search interpreters"
          placeholder="Search by name or language"
          value={search}
          onChange={({ target }) =>
            setSearchParams(target.value ? { search: target.value } : {}, {
              replace: true,
            })
          }
          className="min-h-11 w-full rounded border border-gray-400 px-3 py-1.5 sm:max-w-xs xl:min-h-0"
        />
        {isAdmin && (
          <button
            type="button"
            onClick={() => navigate("/admin/interpreters/add")}
            className="min-h-11 w-full cursor-pointer rounded bg-blue-600 px-5 py-1.5 text-sm font-bold text-white hover:bg-blue-700 sm:w-auto xl:min-h-0"
          >
            + Add Interpreter
          </button>
        )}
      </div>

      {/* Tells screen readers how many people a search found */}
      <p role="status" className="sr-only">
        {search && `${shownInterpreters.length} found`}
      </p>

      {deleteMutation.isError && (
        <div role="alert" className="mb-3 font-bold text-red-700">
          Delete failed: {deleteMutation.error.message}
        </div>
      )}

      <table className={cardTable.table}>
        <thead className={cardTable.head}>
          <tr className="bg-gray-100">
            <th className="px-2 py-3">First Name</th>
            <th className="px-2 py-3">Last Name</th>
            {isAdmin && <th className="px-2 py-3">Email</th>}
            <th className="px-2 py-3">Native</th>
            <th className="px-2 py-3">Target</th>
            <th className="px-2 py-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody className={cardTable.body}>
          {shownInterpreters.map((i) => {
            const { natives, targets } = getNativeTargets(i.languages);
            const name = `${i.first_name} ${i.last_name}`;
            const isDeleting =
              deleteMutation.isPending && deleteMutation.variables === i._id;

            return (
              <tr
                key={i._id}
                className={`${cardTable.row} ${isDeleting ? "opacity-60" : ""}`}
              >
                <td className={cardTable.cell}>
                  <span className={cardTable.label}>First name: </span>
                  <span>{i.first_name}</span>
                </td>
                <td className={cardTable.cell}>
                  <span className={cardTable.label}>Last name: </span>
                  <span>{i.last_name}</span>
                </td>
                {isAdmin && (
                  <td className={cardTable.cell}>
                    <span className={cardTable.label}>Email: </span>
                    <span>{i.email}</span>
                  </td>
                )}
                <td className={cardTable.cell}>
                  <span className={cardTable.label}>Native: </span>
                  <span>{natives}</span>
                </td>
                <td className={cardTable.cell}>
                  <span className={cardTable.label}>Target: </span>
                  <span>{targets}</span>
                </td>
                {/* mt-auto lines the buttons up across neighbouring cards */}
                <td className={`mt-auto pt-3 ${cardTable.cell}`}>
                  <div className="flex justify-center gap-2">
                    <button
                      type="button"
                      title="Details"
                      aria-label={`Details of ${name}`}
                      onClick={() => navigate(`/admin/interpreters/${i._id}`)}
                      className={`${actionClass} bg-gray-500 hover:bg-gray-600`}
                    >
                      <FontAwesomeIcon icon={faCircleInfo} />
                      <span className="text-sm xl:hidden">Details</span>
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
                          <span className="text-sm xl:hidden">Edit</span>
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
                          <span className="text-sm xl:hidden">Delete</span>
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}

          {!shownInterpreters.length && (
            <tr>
              <td colSpan={isAdmin ? 6 : 5} className="p-4 text-gray-600">
                {search
                  ? `No interpreters match “${search}”.`
                  : "No interpreters found."}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
