import { Link } from "react-router-dom";

export default function ClientTable() {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Clients</h2>
        <Link to="add" className="px-4 py-2 bg-blue-600 text-white rounded-md">
          Add Client
        </Link>
      </div>
      <p className="text-gray-600">Client API not wired yet.</p>
    </div>
  );
}
