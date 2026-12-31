import { screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import {
  fakeBackend,
  fullRecord,
  openApp,
  publicRecord,
  reply,
} from "../test/testApp";

// Like the real backend: only admins receive the private fields
const recordFor = ({ token }) =>
  token === "admin-token" ? fullRecord : publicRecord;

beforeEach(() => {
  fakeBackend({
    "GET /interpreters": (request) => reply(200, [recordFor(request)]),
    "GET /interpreters/a1": (request) => reply(200, recordFor(request)),
  });
});

const button = (name) => screen.queryByRole("button", { name });

describe("interpreter list", () => {
  it("offers admins every action and shows emails", async () => {
    openApp("/admin/interpreters", { role: "admin" });

    expect(await screen.findByText("ana@example.com")).toBeTruthy();
    expect(button("+ Add Interpreter")).toBeTruthy();
    expect(button("Edit Ana Diaz")).toBeTruthy();
    expect(button("Delete Ana Diaz")).toBeTruthy();
  });

  it.each([["visitors", undefined], ["ordinary users", "user"]])(
    "shows %s the list without admin actions or emails",
    async (_who, role) => {
      openApp("/admin/interpreters", { role });

      expect(await screen.findByText("Ana")).toBeTruthy();
      expect(button("Details of Ana Diaz")).toBeTruthy();
      expect(button("+ Add Interpreter")).toBeNull();
      expect(button("Edit Ana Diaz")).toBeNull();
      expect(button("Delete Ana Diaz")).toBeNull();
      expect(screen.queryByRole("columnheader", { name: "Email" })).toBeNull();
    },
  );
});

describe("interpreter details", () => {
  it("shows admins the private sections", async () => {
    openApp("/admin/interpreters/a1", { role: "admin" });

    expect(await screen.findByText("Calls (1)")).toBeTruthy();
    expect(screen.getByText("Address")).toBeTruthy();
    expect(button("Edit")).toBeTruthy();
  });

  it("hides the private sections from ordinary users", async () => {
    openApp("/admin/interpreters/a1", { role: "user" });

    expect(await screen.findByText("Viewing public profile")).toBeTruthy();
    expect(screen.queryByText(/^Calls/)).toBeNull();
    expect(screen.queryByText("Address")).toBeNull();
    expect(screen.queryByText("Email")).toBeNull();
    expect(button("Edit")).toBeNull();
  });
});

describe("addresses opened directly", () => {
  it.each([
    "/admin/interpreters/add",
    "/admin/interpreters/a1/edit",
    "/admin/interpreters/a1",
    "/admin/users",
  ])("sends visitors from %s to the login page", async (path) => {
    openApp(path);

    expect(await screen.findByRole("heading", { name: "Login" })).toBeTruthy();
  });

  it.each([
    "/admin/interpreters/add",
    "/admin/interpreters/a1/edit",
    "/admin/users",
  ])(
    "sends ordinary users from %s to the list",
    async (path) => {
      openApp(path, { role: "user" });

      expect(await screen.findByText("Ana")).toBeTruthy();
      expect(screen.queryByLabelText("First Name")).toBeNull();
    },
  );
});
