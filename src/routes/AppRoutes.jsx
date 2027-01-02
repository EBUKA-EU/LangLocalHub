import { lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import PublicLayout from "../components/layouts/PublicLayout";
import AdminLayout from "../components/layouts/AdminLayout";

import Homepage from "../pages/Homepage";
import NotFound from "../pages/NotFound";
import Interpreters from "../pages/Interpreters";
import InterpreterTable from "../components/interpreters/InterpretersTable";
import ProtectedRoute from "./ProtectedRoute";

// Downloaded when they are first opened, so the homepage and the list load less code
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Register"));
const Users = lazy(() => import("../pages/Users"));
const AddInterpreterForm = lazy(
  () => import("../components/interpreters/AddInterpreterForm"),
);
const InterpreterDetails = lazy(
  () => import("../components/interpreters/InterpreterDetails"),
);
const EditInterpreter = lazy(
  () => import("../components/interpreters/EditInterpreter"),
);

export default function AppRoutes() {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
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
    </Routes>
  );
}
