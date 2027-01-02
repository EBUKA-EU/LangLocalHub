// Runs the real pages, routes and session code against a fake backend
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import WakingNotice from "../components/layouts/WakingNotice";
import AppRoutes from "../routes/AppRoutes";

// Load the on-demand pages now, so tests do not wait for them
import "../pages/Login";
import "../pages/Register";
import "../pages/Users";
import "../components/interpreters/AddInterpreterForm";
import "../components/interpreters/EditInterpreter";
import "../components/interpreters/InterpreterDetails";

export const publicRecord = {
  _id: "a1",
  first_name: "Ana",
  last_name: "Diaz",
  is_active: true,
  type: "medical",
  languages: [{ native: "Spanish", target: "English" }],
  badges: [{ badge_name: "CCHI", date_attained: "2025-01-01" }],
  performance: { professionalism: 90, accuracy: 95 },
};

// The backend sends these extra fields to admins only
export const fullRecord = {
  ...publicRecord,
  email: "ana@example.com",
  interpreter_id: "INT-1",
  address: {
    country: "Canada",
    city: "Halifax",
    province: "NS",
    postal_code: "B3H",
  },
  calls: [
    {
      call_id: "call-1",
      call_date: "2025-02-02",
      client_id: "client-1",
      service_type: "video",
      start_time: "09:30 AM",
      status: "completed",
      mins: 30,
      rate_per_min: 1.5,
      pay: 45,
      billable: "yes",
      dropped: "no",
    },
  ],
};

export const reply = (status, body) =>
  new Response(JSON.stringify(body), { status });

// Replaces fetch. Routes look like { "GET /interpreters": () => reply(200, []) }.
// Returns the list of requests, so tests can check what was sent.
export function fakeBackend(routes) {
  const requests = [];
  vi.stubGlobal("fetch", async (url, { method, headers, body }) => {
    // Only wakeServer() sends no method; it is not part of what tests check
    if (!method) return reply(200);

    const request = {
      route: `${method} ${new URL(url).pathname}`,
      token: headers.Authorization?.replace("Bearer ", ""),
      body: body && JSON.parse(body),
    };
    requests.push(request);
    if (!routes[request.route]) {
      throw new Error(`Unexpected request: ${request.route}`);
    }
    return routes[request.route](request);
  });
  return requests;
}

export const loginReply = (role, token = `${role}-token`) =>
  reply(201, { token, role, user: { name: "Test Person" } });

// Opens the app at a path, optionally already logged in with a role
export function openApp(path, { role } = {}) {
  if (role) {
    sessionStorage.setItem(
      "langlocalhub.session",
      JSON.stringify({
        token: `${role}-token`,
        role,
        user: { name: "Test Person", email: "test@example.com" },
      }),
    );
  }
  return {
    user: userEvent.setup(),
    ...render(
      <MemoryRouter initialEntries={[path]}>
        <AuthProvider>
          <AppRoutes />
          <WakingNotice />
        </AuthProvider>
      </MemoryRouter>,
    ),
  };
}
