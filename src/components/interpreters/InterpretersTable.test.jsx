import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  fakeBackend,
  fullRecord,
  openApp,
  publicRecord,
  reply,
} from "../../test/testApp";

const neverReplies = () => new Promise(() => {});
const jose = {
  ...publicRecord,
  _id: "b2",
  first_name: "José",
  last_name: "Silva",
  languages: [{ native: "Portuguese", target: "French" }],
};

describe("searching interpreters", () => {
  const openList = async (path = "/admin/interpreters") => {
    fakeBackend({
      "GET /interpreters": () => reply(200, [publicRecord, jose]),
      "GET /interpreters/b2": () => reply(200, jose),
    });
    const { user } = openApp(path, { role: "user" });
    return { user, box: await screen.findByRole("searchbox") };
  };

  it.each([
    ["a name without its accent", "jose"],
    ["a language", "FRENCH"],
    ["a name and a language", "portuguese  silva "],
  ])("finds people by %s", async (_what, text) => {
    const { user, box } = await openList();

    await user.type(box, text);

    expect(screen.getByText("José")).toBeTruthy();
    expect(screen.queryByText("Ana")).toBeNull();
    expect(screen.getByText("1 found")).toBeTruthy();
  });

  it("says when nobody matches, and shows everyone once cleared", async () => {
    const { user, box } = await openList();

    await user.type(box, "xyz");
    expect(screen.getByText("No interpreters match “xyz”.")).toBeTruthy();

    await user.clear(box);
    expect(screen.getByText("Ana")).toBeTruthy();
    expect(screen.getByText("José")).toBeTruthy();
  });

  it("keeps the search when coming back from a profile", async () => {
    const { user, box } = await openList();
    await user.type(box, "jose");
    await user.click(
      screen.getByRole("button", { name: "Details of José Silva" }),
    );
    await user.click(await screen.findByRole("button", { name: "Back" }));

    expect((await screen.findByRole("searchbox")).value).toBe("jose");
    expect(screen.queryByText("Ana")).toBeNull();
  });
});

describe("saved changes", () => {
  it("shows an edit on the details page without waiting for the server", async () => {
    const routes = {
      "GET /interpreters": () => reply(200, [fullRecord]),
      "GET /interpreters/a1": () => reply(200, fullRecord),
      "PATCH /interpreters/a1": () => reply(200, fullRecord),
    };
    fakeBackend(routes);
    const { user } = openApp("/admin/interpreters/a1", { role: "admin" });
    await screen.findByText("Ana Diaz");
    await user.click(screen.getByRole("button", { name: "Edit" }));
    const firstName = await screen.findByLabelText("First Name");
    await user.clear(firstName);
    await user.type(firstName, "Maria");
    routes["GET /interpreters/a1"] = neverReplies;
    await user.click(
      screen.getAllByRole("button", { name: "Save changes" })[0],
    );

    const details = { name: /^Details of/ };
    await user.click(await screen.findByRole("button", details));

    expect(await screen.findByText("Maria Diaz")).toBeTruthy();
    expect(screen.queryByText("Ana Diaz")).toBeNull();
  });
});

describe("page titles and unknown addresses", () => {
  it.each([
    ["/", "LangLocalHub"],
    ["/login", "Login | LangLocalHub"],
    ["/admin/interpreters", "Interpreters | LangLocalHub"],
  ])("names the page at %s", async (path, title) => {
    fakeBackend({ "GET /interpreters": () => reply(200, []) });
    openApp(path);
    await waitFor(() => expect(document.title).toBe(title));
  });

  it.each(["/no-such-page", "/admin/no-such-page"])(
    "says that %s does not exist",
    async (path) => {
      fakeBackend({});
      openApp(path);

      const heading = { name: "Page not found" };
      expect(await screen.findByRole("heading", heading)).toBeTruthy();
      expect(document.title).toBe("Page not found | LangLocalHub");
    },
  );
});
