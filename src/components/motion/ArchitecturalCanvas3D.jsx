import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import {
  CANCER_LINES,
  CANCER_STARS,
  CELESTIAL_FIELD_STARS,
  PRAESEPE_CLUSTER,
} from "../../data/cancerConstellation";

// Golden ratio icosahedron vertices (normalized to unit sphere)
const PHI = (1 + Math.sqrt(5)) / 2;
const OUTER_VERTICES = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

const OUTER_EDGES = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
  [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
  [4, 9], [9, 8], [8, 6], [6, 2], [2, 4],
  [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
  [1, 8], [5, 9], [11, 4], [10, 2],
];

// Inner octahedron architectural core
const INNER_VERTICES = [
  [0, 0.56, 0],
  [0, -0.56, 0],
  [0.56, 0, 0],
  [-0.56, 0, 0],
  [0, 0, 0.56],
  [0, 0, -0.56],
];

const INNER_EDGES = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
];

// Secondary floating prism (octahedral diamond) for diagonal viewport balance
const PRISM_VERTICES = [
  [0, 0.92, 0],
  [0, -0.92, 0],
  [0.64, 0, 0],
  [-0.64, 0, 0],
  [0, 0, 0.64],
  [0, 0, -0.64],
];

const PRISM_EDGES = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
];

// Precompute unit ring trigonometry (44 segments) to eliminate per-frame Math.cos/sin loops
const RING_SEGMENTS = 44;
const RING_COS = new Float32Array(RING_SEGMENTS + 1);
const RING_SIN = new Float32Array(RING_SEGMENTS + 1);
for (let i = 0; i <= RING_SEGMENTS; i++) {
  const a = (i / RING_SEGMENTS) * Math.PI * 2;
  RING_COS[i] = Math.cos(a);
  RING_SIN[i] = Math.sin(a);
}

// Precompute Cancer star lookup & indexed edges
const STAR_INDEX = Object.fromEntries(CANCER_STARS.map((s, i) => [s.id, i]));
const INDEXED_CANCER_LINES = CANCER_LINES.map((line, idx) => ({
  fromIdx: STAR_INDEX[line.from],
  toIdx: STAR_INDEX[line.to],
  secondary: Boolean(line.secondary),
  phase: idx * 0.23,
})).filter((l) => l.fromIdx !== undefined && l.toIdx !== undefined);

// Combine curated field stars with additional deterministic ambient stars for deeper sky
const BASE_STARS = CELESTIAL_FIELD_STARS.map((s, idx) => ({
  nx: parseFloat(s.x) / 100,
  ny: parseFloat(s.y) / 100,
  vx: ((idx % 2 === 0 ? 1 : -1) * (0.0018 + (idx % 4) * 0.0005)),
  vy: -0.0012 - (idx % 3) * 0.0004,
  size: Math.max(0.85, s.size * 0.65),
  speed: (Math.PI * 2) / Math.max(2.6, s.duration),
  phase: s.delay * 1.4 + idx * 0.55,
  depth: 0.4 + (idx % 4) * 0.22,
  glint: s.size >= 2.2,
}));

const EXTRA_STARS = Array.from({ length: 22 }, (_, i) => ({
  nx: ((i * 37 + 13) % 97) / 100,
  ny: ((i * 53 + 7) % 95) / 100,
  vx: (i % 2 === 0 ? 1 : -1) * (0.0015 + (i % 3) * 0.0006),
  vy: -0.001 - (i % 4) * 0.0003,
  size: 0.7 + (i % 3) * 0.35,
  speed: 1.1 + (i % 5) * 0.32,
  phase: i * 0.85,
  depth: 0.28 + (i % 3) * 0.24,
  glint: i % 7 === 0,
}));

const FIELD_STARS = [...BASE_STARS, ...EXTRA_STARS];

// Periodic diagonal meteor configurations
const METEOR_TRACKS = [
  {
    period: 9.5,
    duration: 1.35,
    offset: 1.5,
    startX: 0.88,
    startY: 0.08,
    endX: 0.32,
    endY: 0.38,
    tail: 96,
  },
  {
    period: 14.0,
    duration: 1.5,
    offset: 7.2,
    startX: 0.62,
    startY: 0.04,
    endX: 0.14,
    endY: 0.32,
    tail: 112,
  },
];

function parseCssRgbTuple(raw, fallback) {
  const parts = String(raw || "")
    .split(",")
    .map((n) => Number.parseInt(n.trim(), 10))
    .filter((n) => Number.isFinite(n));
  if (parts.length >= 3) {
    return {
      rgb: `rgb(${parts[0]}, ${parts[1]}, ${parts[2]})`,
      tuple: `${parts[0]}, ${parts[1]}, ${parts[2]}`,
    };
  }
  return fallback;
}

/**
 * Rich, Cross-Browser 60/120fps Architectural Observatory Canvas Engine:
 * - Multi-strata drifting starfield with subtle diffraction glints
 * - Animated Cancer (♋) celestial chart with rotating astrolabes & traveling signal pulses
 * - Dual-shell 3D geodesic lattice with 3 counter-precessing orbital rings, orbiting satellites,
 *   expanding calibration wave, and connected 3D particle constellation mesh
 * - Diagonal lower-left 3D prism gyroscope, flowing horizon telemetry waves, periodic meteors,
 *   and interactive click calibration ripples
 */
export default function ArchitecturalCanvas3D({
  className = "",
  forceDark = false,
}) {
  const canvasRef = useRef(null);
  const hookReduceMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const root = document.documentElement;
    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const coarsePointerMq = window.matchMedia("(pointer: coarse)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    let isFinePointer = finePointerMq.matches;
    let isCoarsePointer = coarsePointerMq.matches;
    let isReduced =
      Boolean(hookReduceMotion) ||
      reducedMq.matches ||
      root.classList.contains("reduced-motion");

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const palette = {
      isDark: true,
      primary: "rgb(255, 255, 255)",
      primaryTuple: "255, 255, 255",
      accent: "rgb(163, 163, 163)",
      accentTuple: "163, 163, 163",
      lineAlpha: 0.16,
      starAlpha: 0.5,
    };

    const syncPalette = () => {
      const isDark =
        forceDark ||
        root.dataset.theme === "dark" ||
        (root.dataset.theme !== "light" && root.classList.contains("dark"));
      const styles = getComputedStyle(forceDark ? canvas : root);
      const primaryParsed = parseCssRgbTuple(
        styles.getPropertyValue("--brand-primary-rgb"),
        isDark
          ? { rgb: "rgb(255, 255, 255)", tuple: "255, 255, 255" }
          : { rgb: "rgb(23, 23, 23)", tuple: "23, 23, 23" }
      );
      const accentParsed = parseCssRgbTuple(
        styles.getPropertyValue("--brand-accent-rgb"),
        isDark
          ? { rgb: "rgb(163, 163, 163)", tuple: "163, 163, 163" }
          : { rgb: "rgb(102, 102, 102)", tuple: "102, 102, 102" }
      );

      palette.isDark = isDark;
      palette.primary = primaryParsed.rgb;
      palette.primaryTuple = primaryParsed.tuple;
      palette.accent = accentParsed.rgb;
      palette.accentTuple = accentParsed.tuple;
      palette.lineAlpha = isDark ? 0.17 : 0.13;
      palette.starAlpha = isDark ? 0.52 : 0.34;
    };
    syncPalette();

    // Pre-allocated projection buffers (zero per-frame GC)
    const outerProj = OUTER_VERTICES.map(() => ({ x: 0, y: 0, z: 0 }));
    const innerProj = INNER_VERTICES.map(() => ({ x: 0, y: 0, z: 0 }));
    const prismProj = PRISM_VERTICES.map(() => ({ x: 0, y: 0, z: 0 }));
    const ringProj = Array.from({ length: RING_SEGMENTS + 1 }, () => ({
      x: 0,
      y: 0,
      z: 0,
    }));
    const scratchPt = { x: 0, y: 0, z: 0 };

    // Pre-allocated mutable star drift positions
    const starPositions = FIELD_STARS.map((s) => ({
      nx: s.nx,
      ny: s.ny,
    }));

    // 3D ambient particle field + projected buffer for proximity mesh
    const MAX_PARTICLES = 28;
    const particles = Array.from({ length: MAX_PARTICLES }, (_, i) => ({
      x: (((i * 73) % 100) / 100 - 0.5) * 2.7,
      y: (((i * 41) % 100) / 100 - 0.5) * 2.5,
      z: (((i * 29) % 100) / 100 - 0.5) * 2.2,
      vx: (i % 2 === 0 ? 1 : -1) * (0.042 + (i % 5) * 0.012),
      vy: (i % 3 === 0 ? 1 : -1) * (0.032 + (i % 4) * 0.01),
      r: 0.8 + (i % 3) * 0.38,
    }));
    const particleProj = Array.from({ length: MAX_PARTICLES }, () => ({
      x: 0,
      y: 0,
      z: 0,
    }));

    // Pre-allocated pointer click calibration ripple pool
    const MAX_RIPPLES = 4;
    const ripples = Array.from({ length: MAX_RIPPLES }, () => ({
      active: false,
      x: 0,
      y: 0,
      age: 0,
      duration: 1.25,
    }));
    let nextRippleIdx = 0;

    let angleY = 0.45;
    let prismAngleY = 1.2;
    const baseAngleX = 0.28;
    let elapsed = 0;

    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerSmoothX = 0;
    let pointerSmoothY = 0;

    let scrollTargetY = window.scrollY || 0;
    let scrollSmoothY = scrollTargetY;
    let maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );

    const projectPoint = (vx, vy, vz, ax, ay, scale, cx, cy, out) => {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = vx * cosY - vz * sinY;
      const z1 = vx * sinY + vz * cosY;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = vy * cosX - z1 * sinX;
      const z2 = vy * sinX + z1 * cosX;

      const perspective = 3.4 / (3.4 - z2);
      out.x = cx + x1 * scale * perspective;
      out.y = cy + y2 * scale * perspective;
      out.z = z2;
    };

    const drawRingWithSatellite = (
      radius,
      tiltX,
      tiltZ,
      ax,
      ay,
      scale,
      cx,
      cy,
      alpha,
      satAngle,
      satSize,
      intensityScale
    ) => {
      const cosTx = Math.cos(tiltX);
      const sinTx = Math.sin(tiltX);
      const cosTz = Math.cos(tiltZ);
      const sinTz = Math.sin(tiltZ);

      for (let i = 0; i <= RING_SEGMENTS; i++) {
        const px = RING_COS[i] * radius;
        const pz = RING_SIN[i] * radius;
        const py1 = -pz * sinTx;
        const pz1 = pz * cosTx;
        const px2 = px * cosTz - py1 * sinTz;
        const py2 = px * sinTz + py1 * cosTz;

        projectPoint(px2, py2, pz1, ax, ay, scale, cx, cy, ringProj[i]);
      }

      ctx.beginPath();
      ctx.moveTo(ringProj[0].x, ringProj[0].y);
      for (let i = 1; i <= RING_SEGMENTS; i++) {
        ctx.lineTo(ringProj[i].x, ringProj[i].y);
      }
      ctx.globalAlpha = alpha * intensityScale;
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 0.85;
      ctx.stroke();

      // Orbiting satellite node along the tilted ring
      if (satSize > 0) {
        const sxLocal = Math.cos(satAngle) * radius;
        const szLocal = Math.sin(satAngle) * radius;
        const py1 = -szLocal * sinTx;
        const pz1 = szLocal * cosTx;
        const px2 = sxLocal * cosTz - py1 * sinTz;
        const py2 = sxLocal * sinTz + py1 * cosTz;
        projectPoint(px2, py2, pz1, ax, ay, scale, cx, cy, scratchPt);

        ctx.fillStyle = palette.primary;
        ctx.globalAlpha = (palette.isDark ? 0.2 : 0.14) * intensityScale;
        ctx.beginPath();
        ctx.arc(scratchPt.x, scratchPt.y, satSize * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = (palette.isDark ? 0.72 : 0.52) * intensityScale;
        ctx.beginPath();
        ctx.arc(scratchPt.x, scratchPt.y, satSize, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawFrame = (dt) => {
      if (!width || !height) return;

      ctx.clearRect(0, 0, width, height);

      if (!isReduced) {
        elapsed += dt;
        angleY += dt * 0.22;
        prismAngleY -= dt * 0.28;

        const pointerLerp = 1 - Math.exp(-5.5 * dt);
        pointerSmoothX += (pointerTargetX - pointerSmoothX) * pointerLerp;
        pointerSmoothY += (pointerTargetY - pointerSmoothY) * pointerLerp;

        const scrollLerp = 1 - Math.exp(-9.0 * dt);
        scrollSmoothY += (scrollTargetY - scrollSmoothY) * scrollLerp;
      }

      const scrollProgress = Math.min(1, Math.max(0, scrollSmoothY / maxScroll));
      const isCompact = width < 768;
      const isTablet = width >= 768 && width < 1024;
      const intensityScale = isCompact ? 0.7 : 1;

      // ================================================================
      // 1. MULTI-STRATA KINETIC STARFIELD & DIFFRACTION GLINTS
      // ================================================================
      ctx.fillStyle = palette.primary;
      ctx.strokeStyle = palette.primary;
      ctx.lineWidth = 0.65;
      const starParallaxSpan = isCompact ? 42 : 74;

      for (let i = 0; i < FIELD_STARS.length; i++) {
        const s = FIELD_STARS[i];
        const pos = starPositions[i];

        if (!isReduced) {
          pos.nx = (pos.nx + s.vx * dt + 1) % 1;
          pos.ny = (pos.ny + s.vy * dt + 1) % 1;
        }

        const sx = pos.nx * width + pointerSmoothX * 10 * s.depth;
        const syRaw =
          pos.ny * height -
          scrollProgress * starParallaxSpan * s.depth +
          pointerSmoothY * 8 * s.depth;
        const sy = ((syRaw % height) + height) % height;

        const twinkle = isReduced
          ? 0.6
          : 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(elapsed * s.speed + s.phase));

        const alpha = palette.starAlpha * twinkle * intensityScale;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();

        if (s.glint && twinkle > 0.68) {
          const spike = s.size * (2.6 + twinkle * 1.8);
          ctx.globalAlpha = alpha * 0.55;
          ctx.beginPath();
          ctx.moveTo(sx - spike, sy);
          ctx.lineTo(sx + spike, sy);
          ctx.moveTo(sx, sy - spike);
          ctx.lineTo(sx, sy + spike);
          ctx.stroke();
        }
      }

      // ================================================================
      // 2. PERIODIC DIAGONAL METEOR STREAKS
      // ================================================================
      if (!isReduced) {
        for (let m = 0; m < METEOR_TRACKS.length; m++) {
          const track = METEOR_TRACKS[m];
          const cycleTime = (elapsed + track.offset) % track.period;
          if (cycleTime <= track.duration) {
            const p = cycleTime / track.duration;
            const eased = 1 - Math.pow(1 - p, 2.2);
            const fade = Math.sin(p * Math.PI);

            const mx = (track.startX + (track.endX - track.startX) * eased) * width;
            const my = (track.startY + (track.endY - track.startY) * eased) * height;
            const dx = track.endX - track.startX;
            const dy = track.endY - track.startY;
            const dLen = Math.hypot(dx * width, dy * height) || 1;
            const ux = (dx * width) / dLen;
            const uy = (dy * height) / dLen;
            const tx = mx - ux * track.tail;
            const ty = my - uy * track.tail;

            const grad = ctx.createLinearGradient(mx, my, tx, ty);
            grad.addColorStop(0, `rgba(${palette.primaryTuple}, ${0.65 * fade * intensityScale})`);
            grad.addColorStop(0.35, `rgba(${palette.accentTuple}, ${0.28 * fade * intensityScale})`);
            grad.addColorStop(1, `rgba(${palette.accentTuple}, 0)`);

            ctx.globalAlpha = 1;
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(tx, ty);
            ctx.stroke();

            ctx.fillStyle = palette.primary;
            ctx.globalAlpha = 0.75 * fade * intensityScale;
            ctx.beginPath();
            ctx.arc(mx, my, 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // ================================================================
      // 3. FLOWING HORIZON PARAMETRIC TELEMETRY WAVES
      // ================================================================
      const waveBaseY = height * (isCompact ? 0.72 : 0.66) - scrollProgress * 46;
      const waveStep = isCompact ? 28 : 22;

      for (let w = 0; w < 2; w++) {
        const amp = (w === 0 ? 18 : 12) * intensityScale;
        const freq = w === 0 ? 0.0042 : 0.0068;
        const speed = w === 0 ? 0.65 : -0.48;
        const yOffset = w * 26;

        ctx.beginPath();
        for (let x = 0; x <= width + waveStep; x += waveStep) {
          const y =
            waveBaseY +
            yOffset +
            Math.sin(x * freq + elapsed * speed) * amp +
            Math.cos(x * freq * 0.55 - elapsed * speed * 0.7) * (amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = w === 0 ? palette.primary : palette.accent;
        ctx.lineWidth = w === 0 ? 0.9 : 0.7;
        ctx.globalAlpha = (palette.isDark ? (w === 0 ? 0.095 : 0.065) : (w === 0 ? 0.075 : 0.05)) * intensityScale;
        ctx.stroke();

        // Traveling highlight tracer node gliding smoothly along the wave
        if (!isReduced) {
          const tracerProgress = ((elapsed * (w === 0 ? 0.085 : 0.06) + w * 0.45) % 1);
          const tracerX = (w === 0 ? tracerProgress : 1 - tracerProgress) * width;
          const tracerY =
            waveBaseY +
            yOffset +
            Math.sin(tracerX * freq + elapsed * speed) * amp +
            Math.cos(tracerX * freq * 0.55 - elapsed * speed * 0.7) * (amp * 0.45);

          ctx.fillStyle = palette.primary;
          ctx.globalAlpha = (palette.isDark ? 0.45 : 0.3) * intensityScale;
          ctx.beginPath();
          ctx.arc(tracerX, tracerY, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // ================================================================
      // 4. ANIMATED CANCER (♋) CONSTELLATION CHART (UPPER-LEFT SKY)
      // ================================================================
      const chartWidth = isCompact ? 156 : isTablet ? 215 : 260;
      const chartScale = chartWidth / 320;
      const chartOriginX =
        (isCompact ? width * 0.025 : width * 0.042) + pointerSmoothX * 14;
      const chartOriginY =
        (isCompact ? 76 : 84) - scrollProgress * 32 + pointerSmoothY * 10;

      // Rotating Astrolabe Outer & Inner Coordinate Rings
      const outerAstrolabeX = chartOriginX + 176 * chartScale;
      const outerAstrolabeY = chartOriginY + 132 * chartScale;
      ctx.save();
      ctx.translate(outerAstrolabeX, outerAstrolabeY);
      if (!isReduced) ctx.rotate(elapsed * 0.045);
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 0.75;
      ctx.setLineDash([3, 6]);
      ctx.globalAlpha = (palette.isDark ? 0.2 : 0.15) * intensityScale;
      ctx.beginPath();
      ctx.arc(0, 0, 122 * chartScale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const m44CenterX = chartOriginX + 198 * chartScale;
      const m44CenterY = chartOriginY + 121 * chartScale;
      ctx.save();
      ctx.translate(m44CenterX, m44CenterY);
      if (!isReduced) ctx.rotate(-elapsed * 0.09);
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 0.7;
      ctx.setLineDash([2, 4]);
      ctx.globalAlpha = (palette.isDark ? 0.26 : 0.2) * intensityScale;
      ctx.beginPath();
      ctx.arc(0, 0, 23 * chartScale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.setLineDash([]);

      // Constellation Connecting Lines + Traveling Luminous Signal Pulses
      for (let i = 0; i < INDEXED_CANCER_LINES.length; i++) {
        const edge = INDEXED_CANCER_LINES[i];
        const a = CANCER_STARS[edge.fromIdx];
        const b = CANCER_STARS[edge.toIdx];
        const axPos = chartOriginX + a.x * chartScale;
        const ayPos = chartOriginY + a.y * chartScale;
        const bxPos = chartOriginX + b.x * chartScale;
        const byPos = chartOriginY + b.y * chartScale;

        ctx.strokeStyle = palette.primary;
        ctx.globalAlpha = (edge.secondary ? 0.14 : 0.25) * intensityScale;
        ctx.lineWidth = edge.secondary ? 0.7 : 0.95;
        if (edge.secondary) ctx.setLineDash([3, 4]);
        else ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(axPos, ayPos);
        ctx.lineTo(bxPos, byPos);
        ctx.stroke();

        // Traveling signal bead along edge
        if (!isReduced) {
          ctx.setLineDash([]);
          const t = (elapsed * 0.26 + edge.phase) % 1;
          const px = axPos + (bxPos - axPos) * t;
          const py = ayPos + (byPos - ayPos) * t;
          const fade = Math.sin(t * Math.PI);

          ctx.fillStyle = palette.primary;
          ctx.globalAlpha = 0.55 * fade * intensityScale;
          ctx.beginPath();
          ctx.arc(px, py, 1.5 * chartScale + 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.setLineDash([]);

      // M44 Praesepe Open Cluster Dots
      ctx.fillStyle = palette.primary;
      for (let i = 0; i < PRAESEPE_CLUSTER.length; i++) {
        const dot = PRAESEPE_CLUSTER[i];
        const pulse = isReduced
          ? 0.55
          : 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(elapsed * 1.8 + dot.delay * 2.1));
        ctx.globalAlpha = (palette.isDark ? 0.44 : 0.32) * pulse * intensityScale;
        ctx.beginPath();
        ctx.arc(
          chartOriginX + dot.x * chartScale,
          chartOriginY + dot.y * chartScale,
          dot.r * chartScale * 0.9,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      // Primary Cancer Stars with Soft Breathing Beacons
      for (let i = 0; i < CANCER_STARS.length; i++) {
        const star = CANCER_STARS[i];
        const sx = chartOriginX + star.x * chartScale;
        const sy = chartOriginY + star.y * chartScale;
        const r = star.radius * chartScale * 0.7;
        const breath = isReduced
          ? 1
          : 0.85 + 0.3 * Math.sin(elapsed * 1.4 + i * 0.9);

        ctx.fillStyle = palette.primary;
        ctx.globalAlpha = (palette.isDark ? 0.15 : 0.11) * intensityScale;
        ctx.beginPath();
        ctx.arc(sx, sy, r * 2.7 * breath, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = (palette.isDark ? 0.55 : 0.4) * intensityScale;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // ================================================================
      // 5. PRIMARY 3D GEODESIC LATTICE, ORBITAL SATELLITES & PARTICLE MESH
      // ================================================================
      const ax = baseAngleX + pointerSmoothY * 0.38 + scrollProgress * 0.22;
      const ay = angleY + pointerSmoothX * 0.48;
      const cx = isCompact ? width * 0.5 : isTablet ? width * 0.82 : width * 0.855;
      const cy =
        (isCompact ? height * 0.25 : height * 0.27) - scrollProgress * 26;
      const scale = Math.min(width, height) * (isCompact ? 0.21 : 0.178);

      // Update & project 3D particle network
      const activeParticles = isCompact ? 14 : MAX_PARTICLES;
      ctx.fillStyle = palette.accent;
      for (let i = 0; i < activeParticles; i++) {
        const p = particles[i];
        if (!isReduced) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.x > 1.35 || p.x < -1.35) p.vx *= -1;
          if (p.y > 1.35 || p.y < -1.35) p.vy *= -1;
        }
        projectPoint(
          p.x,
          p.y,
          p.z,
          ax * 0.65,
          ay * 0.65,
          scale * 1.55,
          cx,
          cy,
          particleProj[i]
        );
        ctx.globalAlpha = (palette.isDark ? 0.28 : 0.19) * intensityScale;
        ctx.beginPath();
        ctx.arc(particleProj[i].x, particleProj[i].y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Proximity constellation tethers between nearby 3D particles
      const maxLinkDist = isCompact ? 62 : 90;
      const maxLinkDistSq = maxLinkDist * maxLinkDist;
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 0.55;
      for (let i = 0; i < activeParticles; i++) {
        const pa = particleProj[i];
        for (let j = i + 1; j < activeParticles; j++) {
          const pb = particleProj[j];
          const dx = pa.x - pb.x;
          const dy = pa.y - pb.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxLinkDistSq) {
            const proximity = 1 - Math.sqrt(distSq) / maxLinkDist;
            ctx.globalAlpha = proximity * (palette.isDark ? 0.12 : 0.09) * intensityScale;
            ctx.beginPath();
            ctx.moveTo(pa.x, pa.y);
            ctx.lineTo(pb.x, pb.y);
            ctx.stroke();
          }
        }
      }

      // Expanding radial calibration radar ring from 3D lattice center
      if (!isReduced) {
        const radarP = (elapsed * 0.24) % 1;
        const radarR = scale * (0.65 + radarP * 1.45);
        const radarFade = (1 - radarP) * (1 - radarP);
        ctx.strokeStyle = palette.primary;
        ctx.lineWidth = 0.75;
        ctx.globalAlpha = (palette.isDark ? 0.16 : 0.12) * radarFade * intensityScale;
        ctx.beginPath();
        ctx.arc(cx, cy, radarR, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Three Counter-Precessing Orbital Meridian Rings + Orbiting Satellites
      drawRingWithSatellite(
        1.32,
        0.58,
        0.22,
        ax * 0.85,
        ay * 0.72,
        scale,
        cx,
        cy,
        palette.isDark ? 0.15 : 0.12,
        elapsed * 0.75,
        1.7,
        intensityScale
      );
      drawRingWithSatellite(
        1.14,
        -0.72,
        -0.36,
        ax * 0.85,
        -ay * 0.6,
        scale,
        cx,
        cy,
        palette.isDark ? 0.12 : 0.095,
        -elapsed * 0.92 + 2.1,
        1.45,
        intensityScale
      );
      drawRingWithSatellite(
        0.96,
        1.18,
        0.78,
        ax * 0.7,
        ay * 0.95,
        scale,
        cx,
        cy,
        palette.isDark ? 0.095 : 0.075,
        elapsed * 1.1 + 4.2,
        1.25,
        intensityScale
      );

      // Outer Icosahedral Wireframe
      for (let i = 0; i < OUTER_VERTICES.length; i++) {
        const v = OUTER_VERTICES[i];
        projectPoint(v[0], v[1], v[2], ax, ay, scale, cx, cy, outerProj[i]);
      }

      ctx.strokeStyle = palette.primary;
      ctx.lineWidth = 0.95;
      for (let i = 0; i < OUTER_EDGES.length; i++) {
        const [a, b] = OUTER_EDGES[i];
        const pa = outerProj[a];
        const pb = outerProj[b];
        const depthAlpha = Math.max(
          0.04,
          Math.min(palette.lineAlpha, (pa.z + pb.z + 2.2) * 0.048)
        );
        ctx.globalAlpha = depthAlpha * intensityScale;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // Outer Vertex Precision Nodes
      for (let i = 0; i < outerProj.length; i++) {
        const p = outerProj[i];
        const nodeAlpha = Math.max(0.12, Math.min(0.48, (p.z + 1.4) * 0.18));
        ctx.fillStyle = i % 2 === 0 ? palette.primary : palette.accent;
        ctx.globalAlpha = nodeAlpha * intensityScale;
        ctx.beginPath();
        ctx.arc(p.x, p.y, i % 2 === 0 ? 1.9 : 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Inner Counter-Rotating Octahedral Core
      const innerAx = -ax * 0.8;
      const innerAy = -ay * 1.35;
      for (let i = 0; i < INNER_VERTICES.length; i++) {
        const v = INNER_VERTICES[i];
        projectPoint(
          v[0],
          v[1],
          v[2],
          innerAx,
          innerAy,
          scale,
          cx,
          cy,
          innerProj[i]
        );
      }

      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 0.8;
      for (let i = 0; i < INNER_EDGES.length; i++) {
        const [a, b] = INNER_EDGES[i];
        const pa = innerProj[a];
        const pb = innerProj[b];
        ctx.globalAlpha = (palette.isDark ? 0.15 : 0.115) * intensityScale;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // ================================================================
      // 6. SECONDARY LOWER-LEFT 3D PRISM GYROSCOPE (DESKTOP/TABLET)
      // ================================================================
      if (!isCompact) {
        const pxCenter = width * 0.115 + pointerSmoothX * -14;
        const pyCenter = height * 0.79 - scrollProgress * 28 + pointerSmoothY * -10;
        const pScale = Math.min(width, height) * 0.088;
        const pax = -0.32 + pointerSmoothY * 0.3;
        const pay = prismAngleY + pointerSmoothX * 0.4;

        drawRingWithSatellite(
          1.22,
          0.62,
          -0.4,
          pax,
          pay * 0.8,
          pScale,
          pxCenter,
          pyCenter,
          palette.isDark ? 0.12 : 0.09,
          -elapsed * 0.85,
          1.35,
          1
        );

        for (let i = 0; i < PRISM_VERTICES.length; i++) {
          const v = PRISM_VERTICES[i];
          projectPoint(
            v[0],
            v[1],
            v[2],
            pax,
            pay,
            pScale,
            pxCenter,
            pyCenter,
            prismProj[i]
          );
        }

        ctx.strokeStyle = palette.primary;
        ctx.lineWidth = 0.8;
        for (let i = 0; i < PRISM_EDGES.length; i++) {
          const [a, b] = PRISM_EDGES[i];
          const pa = prismProj[a];
          const pb = prismProj[b];
          ctx.globalAlpha = Math.max(
            0.035,
            Math.min(palette.isDark ? 0.14 : 0.11, (pa.z + pb.z + 2) * 0.04)
          );
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.stroke();
        }
      }

      // ================================================================
      // 7. INTERACTIVE CLICK CALIBRATION RIPPLES
      // ================================================================
      if (!isReduced) {
        for (let i = 0; i < MAX_RIPPLES; i++) {
          const rp = ripples[i];
          if (!rp.active) continue;
          rp.age += dt;
          if (rp.age >= rp.duration) {
            rp.active = false;
            continue;
          }
          const t = rp.age / rp.duration;
          const eased = 1 - Math.pow(1 - t, 3);
          const fade = (1 - t) * (1 - t);
          const radius = 12 + eased * 130;

          ctx.strokeStyle = palette.primary;
          ctx.lineWidth = 1.0;
          ctx.globalAlpha = (palette.isDark ? 0.24 : 0.18) * fade;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, radius, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = palette.accent;
          ctx.lineWidth = 0.7;
          ctx.globalAlpha = (palette.isDark ? 0.16 : 0.12) * fade;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, radius * 0.62, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
    };

    const resize = (force = false) => {
      const rect = canvas.getBoundingClientRect();
      const nextWidth = Math.round(rect.width);
      const nextHeight = Math.round(rect.height);
      if (!nextWidth || !nextHeight) return;

      // Prevent mobile Safari/Chrome URL-bar vertical collapse flicker
      if (
        !force &&
        isCoarsePointer &&
        nextWidth === width &&
        Math.abs(nextHeight - height) < 120
      ) {
        return;
      }

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      drawFrame(0);
    };

    let rafId = null;
    let lastTime = 0;

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (now) => {
      if (document.hidden || isReduced) {
        rafId = null;
        return;
      }
      if (!lastTime) lastTime = now;
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;

      drawFrame(dt);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (isReduced || document.hidden || rafId !== null) {
        if (isReduced) drawFrame(0);
        return;
      }
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e) => {
      if (!isFinePointer || isReduced || !window.innerWidth || !window.innerHeight) {
        return;
      }
      pointerTargetX = e.clientX / window.innerWidth - 0.5;
      pointerTargetY = e.clientY / window.innerHeight - 0.5;
    };

    const onPointerDown = (e) => {
      if (isReduced) return;
      const rp = ripples[nextRippleIdx];
      rp.active = true;
      rp.x = e.clientX;
      rp.y = e.clientY;
      rp.age = 0;
      nextRippleIdx = (nextRippleIdx + 1) % MAX_RIPPLES;
    };

    const onPointerReset = () => {
      pointerTargetX = 0;
      pointerTargetY = 0;
    };

    const onScroll = () => {
      scrollTargetY = window.scrollY || 0;
      maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const refreshMotionState = () => {
      isFinePointer = finePointerMq.matches;
      isCoarsePointer = coarsePointerMq.matches;
      isReduced =
        Boolean(hookReduceMotion) ||
        reducedMq.matches ||
        root.classList.contains("reduced-motion");

      if (isReduced) {
        stopLoop();
        drawFrame(0);
      } else {
        startLoop();
      }
    };

    const onThemeChange = () => {
      syncPalette();
      drawFrame(0);
    };

    const attrObserver = new MutationObserver((mutations) => {
      let paletteDirty = false;
      let motionDirty = false;
      for (const m of mutations) {
        if (
          m.attributeName === "data-theme" ||
          m.attributeName === "data-persona"
        ) {
          paletteDirty = true;
        }
        if (m.attributeName === "class") {
          paletteDirty = true;
          motionDirty = true;
        }
        if (m.attributeName === "data-reduced-motion") {
          motionDirty = true;
        }
      }
      if (paletteDirty) onThemeChange();
      if (motionDirty) refreshMotionState();
    });

    attrObserver.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme", "data-persona", "class", "data-reduced-motion"],
    });

    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => resize(false));
      resizeObserver.observe(canvas);
    }

    const onWindowResize = () => resize(true);
    window.addEventListener("resize", onWindowResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerReset, {
      passive: true,
    });
    window.addEventListener("blur", onPointerReset, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("themechange", onThemeChange);
    window.addEventListener("personachange", onThemeChange);

    try {
      finePointerMq.addEventListener?.("change", refreshMotionState);
      coarsePointerMq.addEventListener?.("change", refreshMotionState);
      reducedMq.addEventListener?.("change", refreshMotionState);
    } catch {
      finePointerMq.addListener?.(refreshMotionState);
      coarsePointerMq.addListener?.(refreshMotionState);
      reducedMq.addListener?.(refreshMotionState);
    }

    resize(true);
    startLoop();

    return () => {
      stopLoop();
      attrObserver.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", onWindowResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.removeEventListener("mouseleave", onPointerReset);
      window.removeEventListener("blur", onPointerReset);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("themechange", onThemeChange);
      window.removeEventListener("personachange", onThemeChange);

      try {
        finePointerMq.removeEventListener?.("change", refreshMotionState);
        coarsePointerMq.removeEventListener?.("change", refreshMotionState);
        reducedMq.removeEventListener?.("change", refreshMotionState);
      } catch {
        finePointerMq.removeListener?.(refreshMotionState);
        coarsePointerMq.removeListener?.(refreshMotionState);
        reducedMq.removeListener?.(refreshMotionState);
      }
    };
  }, [hookReduceMotion, forceDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block ${className}`}
    />
  );
}
