// Main application routes for public and admin sections
import { Routes, Route, Navigate } from "react-router-dom";

// Layouts for public and admin areas
import PublicLayout from "../components/layouts/PublicLayout";
import AdminLayout from "../components/layouts/AdminLayout";

// Public pages
import Homepage from "../pages/Homepage";
import Login from "../pages/Login";
import Register from "../pages/Register";

// Admin pages
import Dashboard from "../pages/Dashboard";
import UserRoles from "../pages/UserRoles";
import UserManagement from "../pages/UserManagement";
import AutoResponse from "../pages/AutoResponse";
import Customers from "../pages/Customers";
import Subscriptions from "../pages/Subscriptions";
import Books from "../pages/Books";

// Customer components
import CustomerTable from "../components/customers/CustomerTable";
import AddCustomerForm from "../components/customers/AddCustomerForm";
import CustomerDetails from "../components/customers/CustomerDetails";

// Interpreter pages and components
import Interpreters from "../pages/Interpreters";
import InterpreterTable from "../components/interpreters/InterpretersTable";
import AddInterpreterForm from "../components/interpreters/AddInterpreterForm";
import InterpreterDetails from "../components/interpreters/InterpreterDetails";
import EditInterpreter from "../components/interpreters/EditInterpreter";

// Client pages and components
import Clients from "../pages/Clients";
import ClientTable from "../components/clients/ClientTable";
import AddClientForm from "../components/clients/AddClientForm";
import ClientDetails from "../components/clients/ClientDetails";

// Protected route wrapper
import ProtectedRoute from "./ProtectedRoute";

// Main routing component for the app
export default function AppRoutes() {
  return (
    <Routes>
      {/* Public routes use the PublicLayout */}
      <Route element={<PublicLayout />}>
        {/* Homepage route */}
        <Route path="/" element={<Homepage />} />
        {/* Login page route */}
        <Route path="/login" element={<Login />} />
        {/* Register page route */}
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Admin routes use the AdminLayout and are protected */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {/* Redirect /admin to /admin/home */}
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<Dashboard />} />

        <Route path="user-roles" element={<UserRoles />} />
        <Route path="user-management" element={<UserManagement />} />
        <Route path="auto-response" element={<AutoResponse />} />

        {/* Customers */}
        <Route path="customers" element={<Customers />}>
          <Route index element={<CustomerTable />} />
          <Route path="add" element={<AddCustomerForm />} />
          <Route path=":customerId" element={<CustomerDetails />} />
        </Route>

        {/* Interpreters */}
        <Route path="interpreters" element={<Interpreters />}>
          <Route index element={<InterpreterTable />} />
          <Route path="add" element={<AddInterpreterForm />} />
          <Route path=":interpreterId" element={<InterpreterDetails />} />
          <Route
            path="/admin/interpreters/:id/edit"
            element={<EditInterpreter />}
          />
        </Route>

        {/* Clients */}
        <Route path="clients" element={<Clients />}>
          <Route index element={<ClientTable />} />
          <Route path="add" element={<AddClientForm />} />
          <Route path=":clientId" element={<ClientDetails />} />
        </Route>

        <Route path="subscriptions" element={<Subscriptions />} />
        <Route path="books" element={<Books />} />
      </Route>

      {/* ================= FALLBACK ================= */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
