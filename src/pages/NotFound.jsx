// Shown for addresses that do not exist. Netlify sends them with a 404 status.
import { Link } from "react-router-dom";
import { usePageTitle } from "./usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="text-slate-300">
        The address may be mistyped, or the page may have moved.
      </p>
      <Link
        to="/"
        className="rounded-md bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700"
      >
        Go to the homepage
      </Link>
    </main>
  );
}
