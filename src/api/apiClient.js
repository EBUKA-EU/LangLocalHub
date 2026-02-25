const apiURL = "https://nestjs-backend-api-wotz.onrender.com";

export async function apiFetch(path, { token, method = "GET", body } = {}) {
  const res = await fetch(`${apiURL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    let message = "Request failed";
    try {
      const data = await res.json();
      message = data?.message || message;
    } catch {}
    throw new Error(message);
  }

  // For DELETE that returns no body
  if (res.status === 204) return null;
  return res.json();
}