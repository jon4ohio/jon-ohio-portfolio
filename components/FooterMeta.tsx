"use client";

import { useEffect, useState } from "react";
import { Link } from "@/components/ui/Link";

/** Abuja — matches personSchema address in app/layout.tsx. */
const PLACE = "Abuja, NG";
const COORDS = "9.0765° N, 7.3986° E";

function formatWat(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

/**
 * Live metadata line under the footer (ADR-097): place, coordinates, local WAT time,
 * keyboard hint, colophon link. Clock renders after mount to avoid hydration mismatch.
 */
export default function FooterMeta() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatWat(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  const item: React.CSSProperties = { whiteSpace: "nowrap" };

  return (
    <div
      className="footer-meta"
      style={{
        maxWidth: 1240,
        margin: "0 auto",
        padding: "16px 24px 32px",
        borderTop: "1px solid var(--border-subtle)",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "8px 24px",
        fontSize: 12,
        fontVariantNumeric: "tabular-nums",
        color: "var(--fg-subtle)",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px" }}>
        <span style={item}>{PLACE}</span>
        <span style={item}>{COORDS}</span>
        <span style={item} aria-live="off">
          {time ? `${time} WAT` : "—:— WAT"}
        </span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px" }}>
        <span style={item} className="footer-meta-shortcut">
          Press <kbd className="kbd">D</kbd> to switch theme
        </span>
        <Link href="/colophon" style={{ ...item, color: "var(--fg-subtle)" }}>
          Colophon
        </Link>
        <span style={item}>© {new Date().getFullYear()} John Ohio</span>
      </div>
    </div>
  );
}
