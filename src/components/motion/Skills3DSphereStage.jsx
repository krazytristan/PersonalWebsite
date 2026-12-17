import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { sounds } from "../../utils/audio";

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const RING_SEGMENTS = 48;
const RING_COS = new Float32Array(RING_SEGMENTS + 1);
const RING_SIN = new Float32Array(RING_SEGMENTS + 1);
for (let i = 0; i <= RING_SEGMENTS; i++) {
  const a = (i / RING_SEGMENTS) * Math.PI * 2;
  RING_COS[i] = Math.cos(a);
  RING_SIN[i] = Math.sin(a);
}

function buildFibonacciSpherePoints(items) {
  const n = Math.max(1, items.length);
  return items.map((skill, i) => {
    const y = 1 - (i / Math.max(1, n - 1)) * 2; // +1 .. -1
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = GOLDEN_ANGLE * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    return { skill, ux: x, uy: y * 0.92, uz: z };
  });
}

function wrapAngleDelta(delta) {
  let d = ((delta + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function parseRgbTuple(raw, fallback) {
  const parts = String(raw || "")
    .split(",")
    .map((n) => Number.parseInt(n.trim(), 10))
    .filter((n) => Number.isFinite(n));
  if (parts.length >= 3) {
    return `${parts[0]}, ${parts[1]}, ${parts[2]}`;
  }
  return fallback;
}

/**
 * Interactive 360° 3D Fibonacci Sphere & Geodesic Observatory Stage:
 * - Maps all portfolio technologies onto a balanced 3D spherical lattice
 * - Supports pointer drag / swipe to orbit with momentum inertia, hover slow-down,
 *   and smooth slerp camera focus when selecting a technology or category
 * - Synchronized Canvas 3D wireframe meridian rings + category constellation tethers
 * - Zero React state churn per animation frame; pauses offscreen & honors reduced motion
 */
export default function Skills3DSphereStage({
  allSkills = [],
  filteredSkills = [],
  activeSkill,
  onSelectSkill,
  onInspectModal,
  onPrev,
  onNext,
  compact = false,
}) {
  const hookReduceMotion = useReducedMotion();
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const nodeRefs = useRef([]);
  const telemetryRef = useRef(null);

  const [isAutoOrbit, setIsAutoOrbit] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const spherePoints = useMemo(
    () => buildFibonacciSpherePoints(allSkills),
    [allSkills]
  );

  const visibleSet = useMemo(
    () => new Set(filteredSkills.map((s) => s.name)),
    [filteredSkills]
  );

  const visibleSetRef = useRef(visibleSet);
  const activeNameRef = useRef(activeSkill?.name || "");
  const activeCategoryRef = useRef(activeSkill?.category || "");
  const isAutoOrbitRef = useRef(isAutoOrbit);
  const hoveredIdxRef = useRef(null);

  // Mutable 3D camera state (mutated inside RAF with zero React re-renders)
  const camRef = useRef({
    rotX: 0.24,
    rotY: 0.45,
    velX: 0,
    velY: 0,
    dragging: false,
    dragDist: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    focusActive: false,
    targetRotX: 0.24,
    targetRotY: 0.45,
    needsDraw: true,
  });

  useEffect(() => {
    visibleSetRef.current = visibleSet;
    camRef.current.needsDraw = true;
  }, [visibleSet]);

  useEffect(() => {
    isAutoOrbitRef.current = isAutoOrbit;
    camRef.current.needsDraw = true;
  }, [isAutoOrbit]);

  // Smoothly rotate sphere to face newly selected activeSkill
  useEffect(() => {
    const nextName = activeSkill?.name || "";
    const changed = activeNameRef.current !== nextName;
    activeNameRef.current = nextName;
    activeCategoryRef.current = activeSkill?.category || "";
    camRef.current.needsDraw = true;

    if (!changed || !nextName) return;
    const pt = spherePoints.find((p) => p.skill.name === nextName);
    if (!pt) return;

    const targetY = Math.atan2(pt.ux, pt.uz);
    const z1 = Math.hypot(pt.ux, pt.uz);
    const targetX = Math.atan2(pt.uy, z1);

    camRef.current.targetRotY =
      camRef.current.rotY + wrapAngleDelta(targetY - camRef.current.rotY);
    camRef.current.targetRotX = Math.max(
      -1.25,
      Math.min(1.25, targetX)
    );
    camRef.current.focusActive = true;
    camRef.current.velX = 0;
    camRef.current.velY = 0;
  }, [activeSkill, spherePoints]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const root = document.documentElement;
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isReduced =
      Boolean(hookReduceMotion) ||
      reducedMq.matches ||
      root.classList.contains("reduced-motion");

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isInView = true;
    let rafId = null;
    let lastTime = 0;

    const palette = {
      isDark: true,
      primaryTuple: "255, 255, 255",
      accentTuple: "163, 163, 163",
    };

    const syncPalette = () => {
      const isDark =
        root.dataset.theme === "dark" ||
        (root.dataset.theme !== "light" && root.classList.contains("dark"));
      const styles = getComputedStyle(root);
      palette.isDark = isDark;
      palette.primaryTuple = parseRgbTuple(
        styles.getPropertyValue("--brand-primary-rgb"),
        isDark ? "255, 255, 255" : "23, 23, 23"
      );
      palette.accentTuple = parseRgbTuple(
        styles.getPropertyValue("--brand-accent-rgb"),
        isDark ? "163, 163, 163" : "102, 102, 102"
      );
      camRef.current.needsDraw = true;
    };
    syncPalette();

    // Pre-allocated projection buffers
    const projNodes = spherePoints.map(() => ({
      x: 0,
      y: 0,
      z: 0,
      scale: 1,
    }));
    const ringBuffer = Array.from({ length: RING_SEGMENTS + 1 }, () => ({
      x: 0,
      y: 0,
      z: 0,
    }));

    const project3D = (vx, vy, vz, ax, ay, radius, cx, cy, out) => {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = vx * cosY - vz * sinY;
      const z1 = vx * sinY + vz * cosY;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = vy * cosX - z1 * sinX;
      const z2 = vy * sinX + z1 * cosX;

      const perspective = 3.2 / (3.2 - z2);
      out.x = cx + x1 * radius * perspective;
      out.y = cy + y2 * radius * perspective;
      out.z = z2;
      out.scale = perspective;
    };

    const drawLatitudeRing = (latAngle, ax, ay, radius, cx, cy, alpha) => {
      const r = Math.cos(latAngle);
      const y = Math.sin(latAngle) * 0.92;
      for (let i = 0; i <= RING_SEGMENTS; i++) {
        project3D(
          RING_COS[i] * r,
          y,
          RING_SIN[i] * r,
          ax,
          ay,
          radius,
          cx,
          cy,
          ringBuffer[i]
        );
      }
      ctx.beginPath();
      ctx.moveTo(ringBuffer[0].x, ringBuffer[0].y);
      for (let i = 1; i <= RING_SEGMENTS; i++) {
        ctx.lineTo(ringBuffer[i].x, ringBuffer[i].y);
      }
      ctx.strokeStyle = `rgba(${palette.accentTuple}, ${alpha})`;
      ctx.stroke();
    };

    const drawLongitudeRing = (lonAngle, ax, ay, radius, cx, cy, alpha) => {
      const cosL = Math.cos(lonAngle);
      const sinL = Math.sin(lonAngle);
      for (let i = 0; i <= RING_SEGMENTS; i++) {
        const px = RING_COS[i] * cosL;
        const py = RING_SIN[i] * 0.92;
        const pz = RING_COS[i] * sinL;
        project3D(px, py, pz, ax, ay, radius, cx, cy, ringBuffer[i]);
      }
      ctx.beginPath();
      ctx.moveTo(ringBuffer[0].x, ringBuffer[0].y);
      for (let i = 1; i <= RING_SEGMENTS; i++) {
        ctx.lineTo(ringBuffer[i].x, ringBuffer[i].y);
      }
      ctx.strokeStyle = `rgba(${palette.accentTuple}, ${alpha})`;
      ctx.stroke();
    };

    const renderFrame = (dt) => {
      if (!width || !height) return;
      const cam = camRef.current;

      if (!isReduced && dt > 0) {
        if (cam.focusActive) {
          const slerp = 1 - Math.exp(-7.5 * dt);
          const dx = cam.targetRotX - cam.rotX;
          const dy = cam.targetRotY - cam.rotY;
          cam.rotX += dx * slerp;
          cam.rotY += dy * slerp;
          if (Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002) {
            cam.rotX = cam.targetRotX;
            cam.rotY = cam.targetRotY;
            cam.focusActive = false;
          }
          cam.needsDraw = true;
        } else if (!cam.dragging) {
          if (
            Math.abs(cam.velX) > 0.0005 ||
            Math.abs(cam.velY) > 0.0005
          ) {
            cam.rotX = Math.max(
              -1.35,
              Math.min(1.35, cam.rotX + cam.velX * dt)
            );
            cam.rotY += cam.velY * dt;
            const damping = Math.exp(-3.6 * dt);
            cam.velX *= damping;
            cam.velY *= damping;
            cam.needsDraw = true;
          } else if (isAutoOrbitRef.current) {
            const hoverSlow = hoveredIdxRef.current !== null ? 0.14 : 1;
            cam.rotY += 0.24 * hoverSlow * dt;
            cam.rotX += (0.22 - cam.rotX) * Math.min(1, 0.8 * dt);
            cam.needsDraw = true;
          }
        }
      }

      if (!cam.needsDraw && dt > 0) return;
      cam.needsDraw = false;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * (width < 460 ? 0.34 : 0.37);

      ctx.clearRect(0, 0, width, height);

      // 1. Geodesic 3D Wireframe Sphere Grid (Latitudes + Longitudes)
      ctx.lineWidth = 0.8;
      ctx.setLineDash([3, 5]);
      drawLatitudeRing(0, cam.rotX, cam.rotY, radius, cx, cy, palette.isDark ? 0.16 : 0.14);
      drawLatitudeRing(0.58, cam.rotX, cam.rotY, radius, cx, cy, palette.isDark ? 0.09 : 0.08);
      drawLatitudeRing(-0.58, cam.rotX, cam.rotY, radius, cx, cy, palette.isDark ? 0.09 : 0.08);
      drawLongitudeRing(0, cam.rotX, cam.rotY, radius, cx, cy, palette.isDark ? 0.1 : 0.09);
      drawLongitudeRing(Math.PI / 3, cam.rotX, cam.rotY, radius, cx, cy, palette.isDark ? 0.08 : 0.07);
      drawLongitudeRing((Math.PI * 2) / 3, cam.rotX, cam.rotY, radius, cx, cy, palette.isDark ? 0.08 : 0.07);
      ctx.setLineDash([]);

      // 2. Project all 3D skill nodes
      const visible = visibleSetRef.current;
      const activeName = activeNameRef.current;
      const activeCat = activeCategoryRef.current;
      let activeIndex = -1;

      for (let i = 0; i < spherePoints.length; i++) {
        const pt = spherePoints[i];
        project3D(
          pt.ux,
          pt.uy,
          pt.uz,
          cam.rotX,
          cam.rotY,
          radius,
          cx,
          cy,
          projNodes[i]
        );
        if (pt.skill.name === activeName) activeIndex = i;
      }

      // 3. Draw 3D Constellation Tethers for Active Category & Core Ray
      if (activeIndex >= 0) {
        const activeProj = projNodes[activeIndex];
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(activeProj.x, activeProj.y);
        ctx.strokeStyle = `rgba(${palette.primaryTuple}, ${palette.isDark ? 0.28 : 0.22})`;
        ctx.lineWidth = 1.05;
        ctx.stroke();

        // Connect sibling nodes in active category
        ctx.lineWidth = 0.75;
        for (let i = 0; i < spherePoints.length; i++) {
          if (i === activeIndex) continue;
          const pt = spherePoints[i];
          if (
            pt.skill.category === activeCat &&
            visible.has(pt.skill.name)
          ) {
            const p = projNodes[i];
            const depthAvg = (p.z + activeProj.z + 2) * 0.25;
            ctx.strokeStyle = `rgba(${palette.primaryTuple}, ${
              Math.max(0.06, Math.min(0.24, depthAvg * 0.22))
            })`;
            ctx.beginPath();
            ctx.moveTo(activeProj.x, activeProj.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      // Core 3D nucleus point
      ctx.fillStyle = `rgba(${palette.primaryTuple}, ${palette.isDark ? 0.4 : 0.3})`;
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(${palette.primaryTuple}, ${palette.isDark ? 0.16 : 0.12})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.stroke();

      // 4. Update DOM Skill Nodes via pure GPU translate3d + scale
      for (let i = 0; i < spherePoints.length; i++) {
        const el = nodeRefs.current[i];
        if (!el) continue;

        const pt = spherePoints[i];
        const p = projNodes[i];
        const isMatch = visible.has(pt.skill.name);
        const isActive = pt.skill.name === activeName;
        const isHovered = hoveredIdxRef.current === i;

        const depthNorm = (p.z + 1) * 0.5; // 0 (back) .. 1 (front)
        const baseScale = 0.66 + depthNorm * 0.42;
        const finalScale = isActive
          ? baseScale * 1.18
          : isHovered
          ? baseScale * 1.1
          : isMatch
          ? baseScale
          : baseScale * 0.72;

        const baseOpacity = isMatch ? 0.32 + depthNorm * 0.68 : 0.1 + depthNorm * 0.12;
        const zOrder = Math.round(depthNorm * 80) + (isActive ? 100 : 0);

        el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(
          1
        )}px, 0) translate(-50%, -50%) scale(${finalScale.toFixed(3)})`;
        el.style.opacity = Math.min(1, isActive ? 1 : baseOpacity).toFixed(3);
        el.style.zIndex = String(zOrder);
        el.style.pointerEvents = isMatch ? "auto" : "none";
      }

      // 5. Update telemetry readout lazily without React re-renders
      if (telemetryRef.current) {
        const yawDeg = Math.round(
          (((cam.rotY * 180) / Math.PI) % 360 + 360) % 360
        );
        const pitchDeg = Math.round((cam.rotX * 180) / Math.PI);
        telemetryRef.current.textContent = `YAW ${String(yawDeg).padStart(
          3,
          "0"
        )}° · PITCH ${pitchDeg >= 0 ? "+" : ""}${pitchDeg}°`;
      }
    };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.round(rect.width);
      height = Math.round(rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      camRef.current.needsDraw = true;
      renderFrame(0);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (now) => {
      if (document.hidden || !isInView || isReduced) {
        rafId = null;
        return;
      }
      if (!lastTime) lastTime = now;
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;
      renderFrame(dt);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (isReduced || document.hidden || !isInView || rafId !== null) {
        if (isReduced) renderFrame(0);
        return;
      }
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    };

    const refreshMotion = () => {
      isReduced =
        Boolean(hookReduceMotion) ||
        reducedMq.matches ||
        root.classList.contains("reduced-motion");
      if (isReduced) {
        stopLoop();
        camRef.current.needsDraw = true;
        renderFrame(0);
      } else {
        startLoop();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInView = Boolean(entries[0]?.isIntersecting);
        if (isInView) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(stage);

    const resizeObs =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(resize)
        : null;
    resizeObs?.observe(stage);

    const attrObs = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (
          m.attributeName === "data-theme" ||
          m.attributeName === "data-persona"
        ) {
          syncPalette();
        }
        if (m.attributeName === "class") {
          syncPalette();
          refreshMotion();
        }
        if (m.attributeName === "data-reduced-motion") {
          refreshMotion();
        }
      }
    });
    attrObs.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme", "data-persona", "class", "data-reduced-motion"],
    });

    const onVis = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("themechange", syncPalette);
    window.addEventListener("personachange", syncPalette);
    document.addEventListener("visibilitychange", onVis);

    resize();
    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      resizeObs?.disconnect();
      attrObs.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("themechange", syncPalette);
      window.removeEventListener("personachange", syncPalette);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [hookReduceMotion, spherePoints]);

  const handlePointerDown = (e) => {
    if (e.target.closest("button[data-hud='true']")) return;
    const cam = camRef.current;
    cam.dragging = true;
    cam.focusActive = false;
    cam.dragDist = 0;
    cam.lastPointerX = e.clientX;
    cam.lastPointerY = e.clientY;
    cam.velX = 0;
    cam.velY = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    const cam = camRef.current;
    if (!cam.dragging) return;
    const dx = e.clientX - cam.lastPointerX;
    const dy = e.clientY - cam.lastPointerY;
    cam.lastPointerX = e.clientX;
    cam.lastPointerY = e.clientY;
    cam.dragDist += Math.hypot(dx, dy);

    if (cam.dragDist > 6) {
      try {
        if (!e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.setPointerCapture?.(e.pointerId);
        }
      } catch {}
    }

    const sensitivity = 0.0065;
    cam.rotY += dx * sensitivity;
    cam.rotX = Math.max(-1.35, Math.min(1.35, cam.rotX - dy * sensitivity));
    cam.velY = dx * 0.16;
    cam.velX = -dy * 0.16;
    cam.needsDraw = true;
  };

  const handlePointerEnd = (e) => {
    if (!camRef.current.dragging) return;
    camRef.current.dragging = false;
    setIsDragging(false);
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture?.(e.pointerId);
      }
    } catch {}
  };

  const handleResetView = () => {
    sounds.playPop();
    const cam = camRef.current;
    cam.focusActive = true;
    cam.targetRotX = 0.24;
    cam.targetRotY = 0.45;
    cam.velX = 0;
    cam.velY = 0;
    cam.needsDraw = true;
  };

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className={`relative w-full rounded-3xl glass-elevated border border-brand-border overflow-hidden select-none touch-pan-y md:touch-none ${
        compact
          ? "h-[430px] sm:h-[500px] lg:h-[540px]"
          : "h-[460px] sm:h-[540px] lg:h-[600px]"
      } ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
    >
      {/* Subtle Internal Blueprint Grid + Studio Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 280px at 50% 50%, rgba(var(--brand-primary-rgb), 0.11) 0%, rgba(var(--brand-accent-rgb), 0.03) 48%, transparent 78%)",
        }}
      />

      {/* Synchronized 3D Geodesic Wireframe + Constellation Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      />

      {/* Top HUD Controls */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-5 pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-subtle text-[10px] font-mono uppercase tracking-[0.18em] text-brand-primary">
          <Compass className="w-3.5 h-3.5" />
          <span>3D Sphere • Drag to Orbit</span>
        </div>

        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            data-hud="true"
            onClick={() => {
              sounds.playClick();
              setIsAutoOrbit((v) => !v);
            }}
            aria-label={isAutoOrbit ? "Pause 3D orbit" : "Resume 3D orbit"}
            title={isAutoOrbit ? "Pause Auto-Orbit" : "Resume Auto-Orbit"}
            className="w-8 h-8 rounded-full glass-subtle hover:border-brand-primary/60 text-brand-secondaryText hover:text-brand-text flex items-center justify-center transition"
          >
            {isAutoOrbit ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            data-hud="true"
            onClick={handleResetView}
            aria-label="Reset 3D sphere view"
            title="Reset 3D Orientation"
            className="w-8 h-8 rounded-full glass-subtle hover:border-brand-primary/60 text-brand-secondaryText hover:text-brand-text flex items-center justify-center transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            data-hud="true"
            onClick={onPrev}
            aria-label="Previous technology"
            className="w-8 h-8 rounded-full glass-subtle hover:border-brand-primary/60 text-brand-secondaryText hover:text-brand-text flex items-center justify-center transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            data-hud="true"
            onClick={onNext}
            aria-label="Next technology"
            className="w-8 h-8 rounded-full glass-subtle hover:border-brand-primary/60 text-brand-secondaryText hover:text-brand-text flex items-center justify-center transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Projected 3D Technology Nodes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {spherePoints.map((pt, idx) => {
          const { skill } = pt;
          const isActive = activeSkill?.name === skill.name;
          const shortName = skill.name
            .replace(" (ES6+)", "")
            .replace(" / CSS3", "");

          return (
            <button
              key={skill.name}
              type="button"
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              onMouseEnter={() => {
                hoveredIdxRef.current = idx;
              }}
              onMouseLeave={() => {
                if (hoveredIdxRef.current === idx) {
                  hoveredIdxRef.current = null;
                }
              }}
              onClick={(e) => {
                if (camRef.current.dragDist > 7) return;
                e.stopPropagation();
                sounds.playPop();
                onSelectSkill?.(skill);
                if (
                  typeof window !== "undefined" &&
                  window.innerWidth < 1024 &&
                  isActive
                ) {
                  onInspectModal?.(skill);
                }
              }}
              title={`${skill.name} — ${skill.level}`}
              style={{ left: 0, top: 0 }}
              className={`group/snode absolute flex flex-col items-center gap-1 focus:outline-none will-change-transform cursor-pointer ${
                isActive ? "drop-shadow-[0_0_16px_rgba(var(--brand-primary-rgb),0.45)]" : ""
              }`}
            >
              <span
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl p-2 flex items-center justify-center border transition-[border-color,box-shadow,background-color] duration-200 shadow-lg ${
                  isActive
                    ? "bg-white border-brand-primary ring-2 ring-brand-primary/40"
                    : "bg-white/95 dark:bg-[#171717]/95 border-black/15 dark:border-white/20 group-hover/snode:border-brand-primary"
                }`}
              >
                <img
                  src={skill.icon}
                  alt={skill.name}
                  loading="lazy"
                  draggable={false}
                  className="w-full h-full object-contain pointer-events-none"
                />
              </span>

              <span
                className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-semibold whitespace-nowrap border transition-colors ${
                  isActive
                    ? "bg-brand-primary text-brand-onPrimary border-brand-primary shadow-md"
                    : "glass-subtle text-brand-text border-brand-border opacity-90 group-hover/snode:border-brand-primary/60"
                }`}
              >
                {shortName}
              </span>
            </button>
          );
        })}
      </div>

      {/* Empty Filter Overlay */}
      {filteredSkills.length === 0 && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-brand-bg/50 backdrop-blur-sm">
          <p className="text-xs font-mono text-brand-muted px-4 py-2 rounded-full glass-subtle">
            No matching nodes in active filter
          </p>
        </div>
      )}

      {/* Bottom Telemetry Readout */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-5">
        <span
          ref={telemetryRef}
          className="px-2.5 py-1 rounded-full glass-subtle text-[9px] font-mono tracking-[0.18em] uppercase text-brand-muted tabular-nums"
        >
          YAW 026° · PITCH +14°
        </span>

        <span className="px-2.5 py-1 rounded-full glass-subtle text-[9px] font-mono tracking-[0.16em] uppercase text-brand-secondaryText tabular-nums">
          {filteredSkills.length} / {allSkills.length} Nodes Active
        </span>
      </div>
    </div>
  );
}
