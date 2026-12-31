import { Routes, Route, Navigate } from "react-router-dom";

import PublicLayout from "../components/layouts/PublicLayout";
import AdminLayout from "../components/layouts/AdminLayout";

import Homepage from "../pages/Homepage";
import Login from "../pages/Login";
import Register from "../pages/Register";

import Users from "../pages/Users";
import Interpreters from "../pages/Interpreters";
import InterpreterTable from "../components/interpreters/InterpretersTable";
import AddInterpreterForm from "../components/interpreters/AddInterpreterForm";
import InterpreterDetails from "../components/interpreters/InterpreterDetails";
import EditInterpreter from "../components/interpreters/EditInterpreter";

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
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="interpreters" replace />} />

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

        {/* Users */}
        <Route
          path="users"
          element={
            <ProtectedRoute adminOnly>
              <Users />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
