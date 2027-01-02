// Users page, for admins only
import UsersTable from "../components/users/UsersTable";
import { usePageTitle } from "./usePageTitle";

export default function Users() {
  usePageTitle("Users");
  return (
    <div>
      <h1 className="text-2xl font-bold">Users</h1>
      <p>
        A new role applies right away. The person sees their new options after
        logging in again.
      </p>
      <UsersTable />
    </div>
  );
}
