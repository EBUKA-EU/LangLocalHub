// Admin Interpreters page: heading shared by the list, details and forms
import { Outlet } from "react-router-dom";

export default function Interpreters() {
  return (
    <div>
      {/* Page title */}
      <h1 className="text-2xl font-bold">Interpreters</h1>
      <p>Profiles, languages, credentials and performance in one place.</p>
      <Outlet />
    </div>
  );
}
