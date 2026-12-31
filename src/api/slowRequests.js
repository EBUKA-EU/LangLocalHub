// Tracks requests that take unusually long. The free server shuts down when it is
// idle, and the first request then waits for it to start again.
const SLOW_AFTER_MS = 3000;

let slowCount = 0;
const listeners = new Set();

function changeSlowCount(change) {
  slowCount += change;
  listeners.forEach((listener) => listener());
}

// Call when a request starts; call the returned function when it ends
export function trackRequest() {
  let isSlow = false;
  const timer = setTimeout(() => {
    isSlow = true;
    changeSlowCount(1);
  }, SLOW_AFTER_MS);

  return () => {
    clearTimeout(timer);
    if (isSlow) changeSlowCount(-1);
  };
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const hasSlowRequest = () => slowCount > 0;
