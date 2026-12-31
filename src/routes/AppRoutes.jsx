import { Routes, Route, Navigate } from "react-router-dom";

import PublicLayout from "../components/layouts/PublicLayout";
import AdminLayout from "../components/layouts/AdminLayout";

import Homepage from "../pages/Homepage";
import Login from "../pages/Login";
import Register from "../pages/Register";

import Dashboard from "../pages/Dashboard";
import UserRoles from "../pages/UserRoles";
import UserManagement from "../pages/UserManagement";
import AutoResponse from "../pages/AutoResponse";
import Customers from "../pages/Customers";
import Subscriptions from "../pages/Subscriptions";
import Books from "../pages/Books";

import CustomerTable from "../components/customers/CustomerTable";
import AddCustomerForm from "../components/customers/AddCustomerForm";
import CustomerDetails from "../components/customers/CustomerDetails";

import Interpreters from "../pages/Interpreters";
import InterpreterTable from "../components/interpreters/InterpretersTable";
import AddInterpreterForm from "../components/interpreters/AddInterpreterForm";
import InterpreterDetails from "../components/interpreters/InterpreterDetails";
import EditInterpreter from "../components/interpreters/EditInterpreter";

import Clients from "../pages/Clients";
import ClientTable from "../components/clients/ClientTable";
import AddClientForm from "../components/clients/AddClientForm";
import ClientDetails from "../components/clients/ClientDetails";

import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* ADMIN  */}
      <Route path="/admin/home/login" element={<Login />} />
      <Route path="/admin/home/register" element={<Register />} />
      <Route
        path="/admin"
        element={
          // <ProtectedRoute>
            <AdminLayout />
          // </ProtectedRoute>
        }
      >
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
          {/* Details needs a login; Add and Edit need an admin */}
          <Route
            path="add"
            element={
              <ProtectedRoute adminOnly>
                <AddInterpreterForm />
              </ProtectedRoute>
            }
          />
          <Route
            path=":interpreterId"
            element={
              <ProtectedRoute>
                <InterpreterDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/interpreters/:id/edit"
            element={
              <ProtectedRoute adminOnly>
                <EditInterpreter />
              </ProtectedRoute>
            }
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

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
