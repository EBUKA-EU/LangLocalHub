import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  fakeBackend,
  fullRecord,
  loginReply,
  openApp,
  reply,
} from "../test/testApp";

const expired = () => reply(401, { message: "Unauthorized" });
const neverReplies = () => new Promise(() => {});

async function fillLogin(user) {
  await user.type(await screen.findByLabelText("Email"), "test@example.com");
  await user.type(screen.getByLabelText("Password"), "Passw0rd!");
  await user.click(screen.getByRole("button", { name: "Login" }));
}

async function logout(user) {
  await user.click(screen.getByRole("button", { name: /Account menu/ }));
  await user.click(screen.getByRole("button", { name: "Logout" }));
}

describe("session", () => {
  it("logs in, opens the interpreter list and sends the token", async () => {
    const requests = fakeBackend({
      "POST /login": () => loginReply("admin"),
      "GET /interpreters": () => reply(200, [fullRecord]),
    });
    const { user } = openApp("/login");

    await fillLogin(user);

    expect(await screen.findByText("Ana")).toBeTruthy();
    expect(screen.getByText("Test Person")).toBeTruthy();
    expect(requests.at(-1).token).toBe("admin-token");
  });

  it("shows the reason when login fails", async () => {
    fakeBackend({
      "POST /login": () => reply(401, { message: "Invalid email or password" }),
    });
    const { user } = openApp("/login");

    await fillLogin(user);

    expect(await screen.findByText("Invalid email or password")).toBeTruthy();
    expect(screen.queryByText(/session has expired/)).toBeNull();
  });

  it("stays logged in after a refresh", async () => {
    const backend = {
      "POST /login": () => loginReply("admin"),
      "GET /interpreters": () => reply(200, [fullRecord]),
    };
    fakeBackend(backend);
    const { user, unmount } = openApp("/login");
    await fillLogin(user);
    await screen.findByText("Ana");

    unmount();
    openApp("/admin/interpreters");

    expect(await screen.findByText("Test Person")).toBeTruthy();
  });

  it("logs out and leaves no data for the next visitor", async () => {
    const routes = { "GET /interpreters": () => reply(200, [fullRecord]) };
    const requests = fakeBackend(routes);
    const { user } = openApp("/admin/interpreters", { role: "admin" });
    await screen.findByText("Ana");

    await logout(user);
    expect(await screen.findByRole("heading", { name: "Login" })).toBeTruthy();
    expect(sessionStorage.length).toBe(0);

    routes["GET /interpreters"] = neverReplies;
    await user.click(screen.getByRole("link", { name: "Interpreters" }));

    expect(await screen.findByText("Loading...")).toBeTruthy();
    expect(screen.queryByText("Ana")).toBeNull();
    expect(requests.at(-1).token).toBeUndefined();
  });

  it.each([
    ["accepts it", () => new Response(null, { status: 204 })],
    ["refuses it", expired],
    ["cannot be reached", () => Promise.reject(new TypeError("offline"))],
  ])(
    "ends the token on the server, and logs out even if the server %s",
    async (_what, answer) => {
      const requests = fakeBackend({
        "GET /interpreters": () => reply(200, [fullRecord]),
        "POST /logout": answer,
      });
      const { user } = openApp("/admin/interpreters", { role: "admin" });
      await screen.findByText("Ana");

      await logout(user);

      expect(
        await screen.findByRole("heading", { name: "Login" }),
      ).toBeTruthy();
      const sent = requests.filter(({ route }) => route === "POST /logout");
      expect(sent).toMatchObject([{ token: "admin-token" }]);
      expect(screen.queryByText(/session has expired/)).toBeNull();
    },
  );

  it("asks for a new login when the session has expired", async () => {
    const requests = fakeBackend({ "GET /interpreters": expired });
    openApp("/admin/interpreters", { role: "admin" });

    expect(await screen.findByText(/session has expired/)).toBeTruthy();
    expect(sessionStorage.length).toBe(0);
    // The server already refuses this token, so there is nothing to end
    expect(requests.map(({ route }) => route)).not.toContain("POST /logout");
  });

  it("leaves no data behind when the session expires during a save", async () => {
    const routes = {
      "GET /interpreters": () => reply(200, [fullRecord]),
      "GET /interpreters/a1": () => reply(200, fullRecord),
      "PATCH /interpreters/a1": expired,
    };
    fakeBackend(routes);
    const { user } = openApp("/admin/interpreters", { role: "admin" });
    await user.click(
      await screen.findByRole("button", { name: "Edit Ana Diaz" }),
    );
    await screen.findByLabelText("First Name");

    await user.click(
      screen.getAllByRole("button", { name: "Save changes" })[0],
    );
    await screen.findByText(/session has expired/);
    routes["GET /interpreters"] = neverReplies;
    await user.click(screen.getByRole("link", { name: "Interpreters" }));

    expect(await screen.findByText("Loading...")).toBeTruthy();
    expect(screen.queryByText("Ana")).toBeNull();
  });

  it("ignores a late reply that belongs to an earlier login", async () => {
    let rejectOldRequest;
    const routes = {
      "POST /login": () => loginReply("admin", "new-token"),
      "GET /interpreters": ({ token }) =>
        new Promise((resolve) => {
          // Logging out makes the list ask again without a token; skip that one
          if (token) rejectOldRequest = () => resolve(expired());
        }),
    };
    fakeBackend(routes);
    const { user } = openApp("/admin/interpreters", { role: "admin" });
    await waitFor(() => expect(rejectOldRequest).toBeTypeOf("function"));
    await logout(user);

    routes["GET /interpreters"] = () => reply(200, [fullRecord]);
    await fillLogin(user);
    await screen.findByText("Ana");
    rejectOldRequest();
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(screen.getByText("Test Person")).toBeTruthy();
    expect(screen.queryByText(/session has expired/)).toBeNull();
  });
});
