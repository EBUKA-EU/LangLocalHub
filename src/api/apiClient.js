// Base URL for the backend API
const apiURL = "https://nestjs-backend-api-wotz.onrender.com";

// Generic API fetch function for making HTTP requests
export async function apiFetch(path, { token, method = "GET", body } = {}) {
  // Make a fetch request to the API
  const res = await fetch(`${apiURL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      // Add Authorization header if a token is provided
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    // Stringify the body if present
    body: body ? JSON.stringify(body) : undefined,
  });

  // Handle non-OK responses
  if (!res.ok) {
    let message = "Request failed";
    try {
      const data = await res.json();
      message = data?.message || message;
    } catch {}
    throw new Error(message);
  }

  // For DELETE requests that return no content
  if (res.status === 204) return null;
  // Return the parsed JSON response
  return res.json();
}
