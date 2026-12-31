import { useEffect, useEffectEvent } from "react";

const TIMEOUT_MS = 15 * 60 * 1000;
const ACTIVITY_EVENTS = ["pointerdown", "keydown", "scroll"];

// Calls onTimeout after 15 minutes without a click, key press or scroll.
// Each session starts its own countdown, and no session means no countdown.
export function useInactivityTimeout(session, onTimeout) {
  const handleTimeout = useEffectEvent(onTimeout);

  useEffect(() => {
    if (!session) return;
    let lastActivity = Date.now();
    let timer;

    // Compares clock times, because timers pause while a computer sleeps
    const timeLeft = () => lastActivity + TIMEOUT_MS - Date.now();

    const check = () => {
      clearTimeout(timer);
      if (timeLeft() <= 0) handleTimeout();
      else timer = setTimeout(check, timeLeft());
    };
    const recordActivity = () => {
      // The first click after a long sleep must not revive the session
      if (timeLeft() <= 0) check();
      else lastActivity = Date.now();
    };

    check();
    // Capture also catches scrolling inside the page's own scroll areas
    ACTIVITY_EVENTS.forEach((name) =>
      window.addEventListener(name, recordActivity, true),
    );
    document.addEventListener("visibilitychange", check);

    return () => {
      clearTimeout(timer);
      ACTIVITY_EVENTS.forEach((name) =>
        window.removeEventListener(name, recordActivity, true),
      );
      document.removeEventListener("visibilitychange", check);
    };
  }, [session]);
}
