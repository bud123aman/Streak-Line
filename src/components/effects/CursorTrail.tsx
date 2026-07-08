"use client";

import { useEffect, useRef } from "react";

type Particle = { id: number; x: number; y: number; el: HTMLDivElement };

export function CursorTrail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastSpawn = useRef(0);
  const idCounter = useRef(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isTouch || !containerRef.current) return;

    const container = containerRef.current;

    function handleMove(e: PointerEvent) {
      const now = performance.now();
      if (now - lastSpawn.current < 45) return; // throttle spawn rate
      lastSpawn.current = now;

      const dot = document.createElement("div");
      dot.className = "cursor-trail-dot";
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      container.appendChild(dot);

      requestAnimationFrame(() => {
        dot.style.opacity = "0";
        dot.style.transform = "translate(-50%, -50%) scale(0.3)";
      });

      setTimeout(() => dot.remove(), 650);
    }

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
      <style>{`
        .cursor-trail-dot {
          position: fixed;
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: radial-gradient(circle, rgba(34,211,238,0.9), rgba(34,211,238,0));
          transform: translate(-50%, -50%) scale(1);
          opacity: 0.8;
          transition: opacity 0.6s ease, transform 0.6s ease;
          will-change: opacity, transform;
        }
      `}</style>
    </div>
  );
}
