import { describe, expect, it, vi } from "vitest";
import { fakeBackend, reply } from "../test/testApp";
import { apiFetch } from "./apiClient";

describe("apiFetch", () => {
  it("sends the method, token and body, and returns the JSON reply", async () => {
    const requests = fakeBackend({
      "POST /interpreters": () => reply(201, { _id: "a1" }),
    });

    const result = await apiFetch("/interpreters", {
      method: "POST",
      token: "abc",
      body: { first_name: "Ana" },
    });

    expect(result).toEqual({ _id: "a1" });
    expect(requests).toEqual([
      {
        route: "POST /interpreters",
        token: "abc",
        body: { first_name: "Ana" },
      },
    ]);
  });

  it.each([
    [
      "a single message",
      reply(409, { message: "Email in use" }),
      "Email in use",
    ],
    [
      "a list of validation messages",
      reply(400, { message: ["Too short", "Not an email"] }),
      "Too short. Not an email",
    ],
    [
      "a reply that is not JSON",
      new Response("<h1>Bad gateway</h1>", { status: 502 }),
      "Request failed (502)",
    ],
  ])("turns %s into a readable error", async (_case, response, message) => {
    fakeBackend({ "GET /interpreters": () => response });

    await expect(apiFetch("/interpreters")).rejects.toThrow(message);
  });

  it("explains when the server can't be reached", async () => {
    vi.stubGlobal("fetch", () =>
      Promise.reject(new TypeError("Failed to fetch")),
    );

    await expect(apiFetch("/interpreters")).rejects.toThrow(
      "Could not reach the server. Please try again.",
    );
  });
});
