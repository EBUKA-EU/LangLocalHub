// One user account with its role dropdown
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthContext } from "../../context/useAuthContext";
import { apiFetch } from "../../api/apiClient";
import { cardTable } from "../layouts/cardTable";

export default function UserRow({ user, isCurrentUser }) {
  const queryClient = useQueryClient();
  const { token } = useAuthContext();
  const name = `${user.firstName} ${user.lastName}`;

  const roleMutation = useMutation({
    mutationFn: (role) =>
      apiFetch(`/users/${user._id}/role`, {
        method: "PATCH",
        token,
        body: { role },
      }),
    onSuccess: (updated) => {
      queryClient.setQueryData(["users"], (old = []) =>
        old.map((u) => (u._id === updated._id ? updated : u)),
      );
    },
  });

  const changeRole = (role) => {
    const question =
      role === "admin"
        ? `Make ${name} an admin? They will see private details, and can edit interpreters and change user roles.`
        : `Remove admin access from ${name}?`;
    if (window.confirm(question)) roleMutation.mutate(role);
  };

  return (
    <tr className={cardTable.row}>
      <td className={cardTable.cell}>
        <span className={cardTable.label}>Name: </span>
        {name}
        {isCurrentUser && <span className="text-gray-600"> (you)</span>}
      </td>
      <td className={cardTable.cell}>
        <span className={cardTable.label}>Email: </span>
        <span>{user.email}</span>
      </td>
      <td className={`mt-auto pt-3 ${cardTable.cell}`}>
        <span className={cardTable.label}>Role: </span>
        <select
          aria-label={`Role of ${name}`}
          title={isCurrentUser ? "You cannot change your own role" : undefined}
          // Show the chosen role while it is being saved
          value={roleMutation.isPending ? roleMutation.variables : user.role}
          disabled={isCurrentUser || roleMutation.isPending}
          onChange={(event) => changeRole(event.target.value)}
          className="min-h-11 rounded border border-gray-300 bg-white px-2 py-1 xl:min-h-0 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-600"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        {roleMutation.isError && (
          <div role="alert" className="mt-1 text-sm font-bold text-red-700">
            Role not changed: {roleMutation.error.message}
          </div>
        )}
      </td>
    </tr>
  );
}
