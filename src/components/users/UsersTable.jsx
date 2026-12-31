// Table of user accounts, where admins can change each person's role
import { useQuery } from "@tanstack/react-query";
import { useAuthContext } from "../../context/useAuthContext";
import { apiFetch } from "../../api/apiClient";
import UserRow from "./UserRow";

export default function UsersTable() {
  const { token, user: currentUser } = useAuthContext();

  const {
    data: users = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["users"],
    queryFn: () => apiFetch("/users", { token }),
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>An error occurred - {error.message}</p>;

  return (
    <div className="mx-auto mt-6 max-w-5xl rounded-lg bg-white p-4 shadow-md sm:p-8">
      {/* Scrolls sideways on narrow screens */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-2 py-3">Name</th>
              <th className="px-2 py-3">Email</th>
              <th className="px-2 py-3">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <UserRow
                key={user._id}
                user={user}
                // Emails are unique, and the login reply has no user id
                isCurrentUser={user.email === currentUser?.email}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
