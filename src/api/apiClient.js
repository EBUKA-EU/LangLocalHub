import { trackRequest } from "./slowRequests";

// Backend address: set VITE_API_URL to use another one, such as a local backend.
// The live site may only contact the address listed in public/_headers.
const apiURL = (
  import.meta.env.VITE_API_URL || "https://nestjs-backend-api-wotz.onrender.com"
).replace(/\/+$/, "");

// Called with the rejected token when the backend no longer accepts a login
let onSessionExpired = null;

export function setSessionExpiredHandler(handler) {
  onSessionExpired = handler;
}

// Read the backend's error message; validation errors arrive as a list
async function getErrorMessage(res) {
  try {
    const { message } = await res.json();
    if (Array.isArray(message)) return message.join(". ");
    if (message) return message;
  } catch {
    // The response was not JSON, so use the general message below
  }
  return `Request failed (${res.status})`;
}

// Start the server early, while the visitor is still reading. The reply is not
// used, and a failure does not matter because the next request tries again.
export function wakeServer() {
  fetch(apiURL, { mode: "no-cors" }).catch(() => {});
}

// Ask the backend to stop accepting a token. The user does not wait for the reply:
// they are already logged out here, and the token expires within an hour anyway.
export function endServerSession(token) {
  fetch(`${apiURL}/logout`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    keepalive: true, // Finish sending even if the tab is closed
  }).catch(() => {});
}

// Send a request to the backend and return its JSON response
export async function apiFetch(path, { token, method = "GET", body } = {}) {
  const endTracking = trackRequest();
  let res;
  try {
    res = await fetch(`${apiURL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        // Add Authorization header if a token is provided
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    // fetch only throws when no response arrives
    throw new Error("Could not reach the server. Please try again.");
  } finally {
    endTracking();
  }

  // A 401 without a token is only a failed login, not an expired session
  if (res.status === 401 && token) onSessionExpired?.(token);

  if (!res.ok) throw new Error(await getErrorMessage(res));

  // For DELETE requests that return no content
  if (res.status === 204) return null;
  return res.json();
}
