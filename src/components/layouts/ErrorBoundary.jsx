// Shows a message instead of an empty page when something fails while rendering,
// such as a page file that a newer version of the site has replaced
import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main
        role="alert"
        className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center"
      >
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p>The site may have been updated. Reload the page to continue.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="min-h-11 cursor-pointer rounded bg-blue-600 px-5 py-2 font-bold text-white hover:bg-blue-700"
        >
          Reload
        </button>
      </main>
    );
  }
}
