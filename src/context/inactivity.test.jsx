import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeBackend, fullRecord, openApp, reply } from "../test/testApp";

const MINUTE = 60 * 1000;
const pass = (minutes) =>
  act(() => vi.advanceTimersByTimeAsync(minutes * MINUTE));
const notice = () => screen.queryByText(/because you were inactive/);

const openList = async () => {
  openApp("/admin/interpreters", { role: "admin" });
  await pass(0.01);
  expect(screen.getByText("ana@example.com")).toBeTruthy();
};

beforeEach(() => {
  vi.useFakeTimers();
  fakeBackend({ "GET /interpreters": () => reply(200, [fullRecord]) });
});
afterEach(() => vi.useRealTimers());

describe("inactivity", () => {
  it("logs out after 15 minutes and removes private data", async () => {
    await openList();

    await pass(14.9);
    expect(screen.getByText("ana@example.com")).toBeTruthy();
    await pass(0.2);

    expect(notice()).toBeTruthy();
    expect(screen.queryByText("ana@example.com")).toBeNull();
    expect(sessionStorage.length).toBe(0);
  });

  it.each([
    ["clicking", () => fireEvent.pointerDown(document.body)],
    ["typing", () => fireEvent.keyDown(document.body, { key: "a" })],
    [
      "scrolling the page area",
      () => fireEvent.scroll(screen.getByRole("table")),
    ],
  ])("starts the 15 minutes again after %s", async (_what, doActivity) => {
    await openList();
    await pass(10);
    doActivity();

    await pass(14);
    expect(screen.getByText("ana@example.com")).toBeTruthy();
    await pass(1.1);
    expect(notice()).toBeTruthy();
  });

  // Moving the clock without running timers is what a sleeping computer does
  it.each([
    [
      "the page is shown again",
      () => fireEvent(document, new Event("visibilitychange")),
    ],
    ["the first click", () => fireEvent.pointerDown(document.body)],
  ])("logs out after a long sleep on %s", async (_when, wakeUp) => {
    await openList();
    vi.setSystemTime(Date.now() + 20 * MINUTE);
    wakeUp();
    await pass(0);

    expect(notice()).toBeTruthy();
  });

  it("does not affect visitors", async () => {
    openApp("/admin/interpreters");
    await pass(20);

    expect(notice()).toBeNull();
    expect(screen.getByRole("table")).toBeTruthy();
  });
});
