"use client";

import { useSyncExternalStore } from "react";

const everyFiveSeconds = (update: () => void) => {
  const timer = setInterval(update, 5000);
  return () => clearInterval(timer);
};

/** Real local time, because the team really is in three places. */
export function LocalClock({ timeZone }: { timeZone: string }) {
  const time = useSyncExternalStore(
    everyFiveSeconds,
    () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone,
      }).format(new Date()),
    () => "--:--",
  );

  return <b>{time}</b>;
}
