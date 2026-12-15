import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Lightweight 60fps 3D Wireframe Architectural Lattice & Subtle Particle Field.
 * Responds to desktop pointer movement and gracefully degrades on touch devices or reduced-motion.
 */
export default function ArchitecturalCanvas3D({ className = "" }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduceMotion || isCoarse) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = null;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // 3D Octahedral / Architectural Lattice Vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const vertices = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    const edges = [
      [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
      [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
      [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
      [4, 9], [9, 8], [8, 6], [6, 2], [2, 4],
      [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
      [0, 5], [1, 8], [5, 9], [11, 4], [10, 2],
    ];

    // Subtle floating telemetry particles
    const particles = Array.from({ length: 24 }, () => ({
      x: (Math.random() - 0.5) * 2.4,
      y: (Math.random() - 0.5) * 2.4,
      z: (Math.random() - 0.5) * 2.4,
      vx: (Math.random() - 0.5) * 0.0015,
      vy: (Math.random() - 0.5) * 0.0015,
      r: Math.random() * 1.4 + 0.8,
    }));

    let angleY = 0;
    let angleX = 0.25;
    let targetOffsetX = 0;
    let targetOffsetY = 0;

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 0.5;
      const ny = (e.clientY / window.innerHeight - 0.5) * 0.5;
      targetOffsetX = ny;
      targetOffsetY = nx;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const project = ([x, y, z], ax, ay, scale, cx, cy) => {
      // Rotate Y
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      // Rotate X
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const perspective = 3.2 / (3.2 - z2);
      return {
        x: cx + x1 * scale * perspective,
        y: cy + y2 * scale * perspective,
        z: z2,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.dataset.theme !== "light";
      const rgb = isDark ? "255, 255, 255" : "23, 23, 23";
      const silverRgb = isDark ? "163, 163, 163" : "102, 102, 102";

      angleY += 0.0022;
      const ax = angleX + targetOffsetX;
      const ay = angleY + targetOffsetY;
      const cx = width * 0.78;
      const cy = height * 0.45;
      const scale = Math.min(width, height) * 0.24;

      // Draw monochrome floating particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (Math.abs(p.x) > 1.3) p.vx *= -1;
        if (Math.abs(p.y) > 1.3) p.vy *= -1;
        const proj = project([p.x, p.y, p.z], ax * 0.6, ay * 0.6, scale * 1.4, cx, cy);
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${silverRgb}, ${isDark ? 0.26 : 0.18})`;
        ctx.fill();
      });

      const projected = vertices.map((v) => project(v, ax, ay, scale, cx, cy));

      // Draw wireframe lattice edges
      ctx.lineWidth = 1;
      edges.forEach(([a, b]) => {
        const pa = projected[a];
        const pb = projected[b];
        const alpha = Math.max(0.05, Math.min(isDark ? 0.22 : 0.14, (pa.z + pb.z + 2) * 0.055));
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
        ctx.stroke();
      });

      // Draw vertex nodes
      projected.forEach((p, idx) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, idx % 2 === 0 ? 2.4 : 1.8, 0, Math.PI * 2);
        ctx.fillStyle = idx % 2 === 0
          ? `rgba(${rgb}, ${isDark ? 0.45 : 0.32})`
          : `rgba(${silverRgb}, ${isDark ? 0.45 : 0.32})`;
        ctx.fill();
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none hidden lg:block ${className}`}
    />
  );
}
