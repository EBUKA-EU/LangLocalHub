import { render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ErrorBoundary from "./ErrorBoundary";

afterEach(() => vi.restoreAllMocks());

it("shows a way to continue when a page cannot be shown", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const BrokenPage = () => {
    throw new Error("Failed to fetch dynamically imported module");
  };

  render(
    <ErrorBoundary>
      <BrokenPage />
    </ErrorBoundary>,
  );

  expect(screen.getByRole("alert").textContent).toContain(
    "Something went wrong",
  );
  expect(screen.getByRole("button", { name: "Reload" })).toBeTruthy();
});
