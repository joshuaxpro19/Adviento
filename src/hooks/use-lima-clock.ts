"use client";

import { useCallback, useSyncExternalStore } from "react";

function getSnapshot() {
  return Math.floor(Date.now() / 1000);
}

function getServerSnapshot() {
  return null;
}

export function useLimaClock(intervalMs = 30_000) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const interval = window.setInterval(onStoreChange, intervalMs);
      return () => window.clearInterval(interval);
    },
    [intervalMs],
  );

  const timestamp = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return timestamp === null ? null : new Date(timestamp * 1000);
}
