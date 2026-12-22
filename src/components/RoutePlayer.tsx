"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "../data/types";

export default function RoutePlayer({ children, locale }: { children: ReactNode; locale: Locale }) {
  const diagram = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(typeof Element.prototype.animate === "function"), []);

  // Keep the full figure visible until the reader asks to trace the four hops.
  function trace() {
    const root = diagram.current!;
    root.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    const edges = root.querySelectorAll(".tree__route");
    const hop = 580;
    edges.forEach((edge, i) => {
      edge.animate([
        { strokeDasharray: "1 1", strokeDashoffset: 1, opacity: .1 },
        { strokeDasharray: "1 1", strokeDashoffset: 0, opacity: 1 },
      ], { duration: hop, delay: hop * i, fill: "backwards" });
    });
    root.querySelectorAll(".tree__rings circle").forEach((ring, i) => {
      ring.animate([
        { strokeOpacity: .1 }, { strokeOpacity: .72, stroke: "#52f3d0" }, { strokeOpacity: .1 },
      ], { duration: 520, delay: hop * (i + 1) - 260 });
    });
    root.querySelector(".tree__target-ring")?.animate([
      { r: "11px", opacity: .2 }, { r: "18px", opacity: 1 }, { r: "11px", opacity: 1 },
    ], { duration: 650, delay: hop * edges.length, fill: "backwards" });
  }

  return (
    <div className="route-player" ref={diagram}>
      {children}
      {ready && (
        <button type="button" className="trace-route" onClick={trace}>
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2l10 6-10 6z" /></svg>
          {locale === "uk" ? "Простежити маршрут" : "Trace the route"}
        </button>
      )}
    </div>
  );
}
