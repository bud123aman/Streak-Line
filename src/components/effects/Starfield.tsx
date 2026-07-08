"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; baseAlpha: number; twinkleSpeed: number; phase: number };
type ShootingStar = { x: number; y: number; vx: number; vy: number; life: number; maxLife: number };

/**
 * Renders a full-viewport starfield to a fixed <canvas>. Pure canvas +
 * requestAnimationFrame rather than WebGL/Three.js — visually equivalent
 * for a 2D star layer, but far cheaper to run continuously behind scrolling
 * content, and has no risk of a missing GPU context on lower-end devices.
 */
export function Starfield({ density = 0.00012 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width;
      canvas!.height = height;
      const count = Math.floor(width * height * density);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.2,
        baseAlpha: Math.random() * 0.6 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function maybeSpawnShootingStar() {
      if (Math.random() < 0.003 && shootingStars.length < 2) {
        const startX = Math.random() * width * 0.6 + width * 0.2;
        shootingStars.push({
          x: startX,
          y: -10,
          vx: -4 - Math.random() * 3,
          vy: 5 + Math.random() * 3,
          life: 0,
          maxLife: 40 + Math.random() * 20,
        });
      }
    }

    let t = 0;
    function draw() {
      ctx!.clearRect(0, 0, width, height);

      for (const s of stars) {
        const alpha = prefersReducedMotion
          ? s.baseAlpha
          : s.baseAlpha * (0.7 + 0.3 * Math.sin(t * s.twinkleSpeed + s.phase));
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(200, 225, 255, ${alpha})`;
        ctx!.fill();
      }

      if (!prefersReducedMotion) {
        maybeSpawnShootingStar();
        shootingStars = shootingStars.filter((sh) => sh.life < sh.maxLife);
        for (const sh of shootingStars) {
          sh.x += sh.vx;
          sh.y += sh.vy;
          sh.life += 1;
          const fade = 1 - sh.life / sh.maxLife;
          const grad = ctx!.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 6, sh.y - sh.vy * 6);
          grad.addColorStop(0, `rgba(180,225,255,${fade})`);
          grad.addColorStop(1, "rgba(180,225,255,0)");
          ctx!.strokeStyle = grad;
          ctx!.lineWidth = 1.5;
          ctx!.beginPath();
          ctx!.moveTo(sh.x, sh.y);
          ctx!.lineTo(sh.x - sh.vx * 6, sh.y - sh.vy * 6);
          ctx!.stroke();
        }
      }

      t += 1;
      raf = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 h-full w-full"
    />
  );
}
