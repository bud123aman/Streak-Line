"use client";

import { useEffect, useRef } from "react";

/**
 * Two things layered here:
 * 1. Static nebula cloud blobs (CSS radial gradients, no JS needed).
 * 2. A soft glow that follows the mouse via CSS custom properties updated
 *    on pointermove — cheaper than re-rendering React state on every move.
 */
export function NebulaField() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    function handleMove(e: PointerEvent) {
      if (!glowRef.current) return;
      glowRef.current.style.setProperty("--mx", `${e.clientX}px`);
      glowRef.current.style.setProperty("--my", `${e.clientY}px`);
    }
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-30"
        style={{
          background:
            "radial-gradient(ellipse 1000px 700px at 10% -10%, rgba(167,139,250,0.14), transparent 60%)," +
            "radial-gradient(ellipse 900px 700px at 100% 20%, rgba(34,211,238,0.12), transparent 55%)," +
            "radial-gradient(ellipse 800px 800px at 40% 110%, rgba(45,212,191,0.08), transparent 60%)",
        }}
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 hidden md:block"
        style={
          {
            "--mx": "50vw",
            "--my": "50vh",
            background:
              "radial-gradient(circle 380px at var(--mx) var(--my), rgba(34,211,238,0.07), transparent 70%)",
          } as React.CSSProperties
        }
      />
    </>
  );
}
