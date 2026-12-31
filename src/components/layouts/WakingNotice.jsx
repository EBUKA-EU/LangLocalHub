// Explains a long wait while the server starts up
import { useSyncExternalStore } from "react";
import { hasSlowRequest, subscribe } from "../../api/slowRequests";

export default function WakingNotice() {
  const isSlow = useSyncExternalStore(subscribe, hasSlowRequest);

  return (
    // Always on the page, so screen readers announce the message when it appears
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-center"
    >
      {isSlow && (
        <p className="rounded-lg bg-gray-900 px-4 py-3 text-center text-sm font-medium text-white shadow-lg ring-1 ring-white/20">
          The server is waking up. This can take up to a minute.
        </p>
      )}
    </div>
  );
}
