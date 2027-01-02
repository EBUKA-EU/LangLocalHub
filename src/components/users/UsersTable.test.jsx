import { screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fakeBackend, openApp, reply } from "../../test/testApp";

const me = {
  _id: "u1",
  firstName: "Test",
  lastName: "Person",
  email: "test@example.com",
  role: "admin",
};
const ben = {
  _id: "u2",
  firstName: "Ben",
  lastName: "Lee",
  email: "ben@example.com",
  role: "user",
};

let requests;
let changeReply;
const roleChanges = () =>
  requests.filter(({ route }) => route.startsWith("PATCH"));

const openUsers = async () => {
  const { user } = openApp("/admin/users", { role: "admin" });
  const role = await screen.findByLabelText("Role of Ben Lee");
  return { user, role };
};

beforeEach(() => {
  changeReply = ({ body }) => reply(200, { ...ben, role: body.role });
  requests = fakeBackend({
    "GET /interpreters": () => reply(200, []),
    "GET /users": () => reply(200, [me, ben]),
    "PATCH /users/u2/role": (request) => changeReply(request),
  });
  vi.stubGlobal(
    "confirm",
    vi.fn(() => true),
  );
});

describe("users page", () => {
  it("is linked in the sidebar for admins and lists the accounts", async () => {
    const { user } = openApp("/admin/interpreters", { role: "admin" });
    await user.click(screen.getByRole("link", { name: "Users" }));

    expect(await screen.findByText("ben@example.com")).toBeTruthy();
    expect(screen.getByLabelText("Role of Ben Lee").value).toBe("user");
  });

  it.each([
    ["visitors", undefined],
    ["ordinary users", "user"],
  ])("is not linked for %s", async (_who, role) => {
    openApp("/admin/interpreters", { role });

    expect(await screen.findByRole("table")).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Users" })).toBeNull();
  });

  it("saves a new role after confirming", async () => {
    const { user, role } = await openUsers();
    await user.selectOptions(role, "admin");

    await waitFor(() => expect(role.disabled).toBe(false));
    expect(role.value).toBe("admin");
    expect(window.confirm).toHaveBeenCalledOnce();
    expect(roleChanges()).toEqual([
      {
        route: "PATCH /users/u2/role",
        token: "admin-token",
        body: { role: "admin" },
      },
    ]);
  });

  it("changes nothing when the question is cancelled", async () => {
    window.confirm.mockReturnValue(false);
    const { user, role } = await openUsers();
    await user.selectOptions(role, "admin");

    expect(role.value).toBe("user");
    expect(roleChanges()).toEqual([]);
  });

  it("shows why a change failed and keeps the old role", async () => {
    changeReply = () => reply(404, { message: "User not found" });
    const { user, role } = await openUsers();
    await user.selectOptions(role, "admin");

    expect((await screen.findByRole("alert")).textContent).toBe(
      "Role not changed: User not found",
    );
    expect(role.value).toBe("user");
  });

  it("does not let admins change their own role", async () => {
    const { role } = await openUsers();

    expect(screen.getByLabelText("Role of Test Person").disabled).toBe(true);
    expect(role.disabled).toBe(false);
  });
});
