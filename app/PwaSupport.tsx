"use client";

import { useEffect } from "react";
import { useOfflineStatus } from "./events";

export default function PwaSupport() {
  const offline = useOfflineStatus();

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Service worker registration is progressive; localStorage still works if unavailable.
      });
    }
  }, []);

  if (!offline) return null;

  return (
    <div className="offline-pill" role="status" aria-live="polite">
      Offline mode · Entries save locally on this device
    </div>
  );
}
