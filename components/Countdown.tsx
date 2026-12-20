"use client";

/** Countdown to a release date (Kathmandu midnight). Before hydration it shows the date only, so no mismatch. */
import { useEffect, useState } from "react";

const KTM_OFFSET = "+05:45";

export function releaseAt(date: string): number {
  return Date.parse(`${date}T00:00:00${KTM_OFFSET}`);
}

export function Countdown({ date }: { date: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);
  const label = new Date(releaseAt(date)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kathmandu",
  });
  if (now === null)
    return (
      <p className="sf-small">
        <b>Arriving {label}</b>
      </p>
    );
  const ms = releaseAt(date) - now;
  if (ms <= 0)
    return (
      <p className="sf-small">
        <b>Arriving any day now</b> (expected {label})
      </p>
    );
  const d = Math.floor(ms / 86_400_000),
    h = Math.floor((ms % 86_400_000) / 3_600_000),
    m = Math.floor((ms % 3_600_000) / 60_000);
  return (
    <div>
      <p className="sf-small" style={{ marginBottom: 8 }}>
        Arriving <b>{label}</b>
      </p>
      <p className="sf-countdown" role="timer" aria-label={`${d} days, ${h} hours and ${m} minutes to go`}>
        <span>
          {d}
          <small>days</small>
        </span>
        <span>
          {h}
          <small>hrs</small>
        </span>
        <span>
          {m}
          <small>min</small>
        </span>
      </p>
    </div>
  );
}
