import { act, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { openApp, publicRecord, reply } from "../../test/testApp";

const notice = () => screen.queryByText(/The server is waking up/);
const wait = (ms) => act(() => vi.advanceTimersByTimeAsync(ms));

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe("waking notice", () => {
  it("appears after 3 seconds and goes away when the reply arrives", async () => {
    let sendReply;
    vi.stubGlobal("fetch", () => new Promise((done) => (sendReply = done)));
    openApp("/admin/interpreters");

    await wait(2900);
    expect(notice()).toBeNull();
    await wait(200);
    expect(notice()).toBeTruthy();

    sendReply(reply(200, [publicRecord]));
    await wait(100);
    expect(notice()).toBeNull();
    expect(screen.getByText("Ana")).toBeTruthy();
  });

  it("stays away when the server answers quickly", async () => {
    vi.stubGlobal("fetch", async () => reply(200, [publicRecord]));
    openApp("/admin/interpreters");

    await wait(5000);
    expect(screen.getByText("Ana")).toBeTruthy();
    expect(notice()).toBeNull();
  });

  it("goes away when the request fails", async () => {
    let fail;
    vi.stubGlobal(
      "fetch",
      () => new Promise((_done, reject) => (fail = reject)),
    );
    openApp("/admin/interpreters");

    await wait(3100);
    expect(notice()).toBeTruthy();
    fail(new TypeError("Failed to fetch"));
    await wait(100);
    expect(notice()).toBeNull();
  });
});

describe("waking the server early", () => {
  it.each(["/", "/login", "/register"])(
    "sends one request from %s without showing the notice",
    async (path) => {
      const fetchCalls = vi.fn(() => new Promise(() => {}));
      vi.stubGlobal("fetch", fetchCalls);
      openApp(path);

      await wait(5000);
      expect(fetchCalls).toHaveBeenCalledOnce();
      expect(notice()).toBeNull();
    },
  );

  it("does not break the page when the server can't be reached", async () => {
    vi.stubGlobal("fetch", () =>
      Promise.reject(new TypeError("Failed to fetch")),
    );
    openApp("/login");

    await wait(100);
    expect(screen.getByRole("heading", { name: "Login" })).toBeTruthy();
  });
});
