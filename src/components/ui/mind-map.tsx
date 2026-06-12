import { useEffect, useRef } from "react";

// ─── Theme ──────────────────────────────────────────────────────────────────
const G = { r: 200, g: 169, b: 110 };
const W = { r: 245, g: 217, b: 138 };
const rgba = (r: number, g: number, b: number, a: number) =>
  `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${Math.max(0, Math.min(1, a))})`;

// ─── Data ────────────────────────────────────────────────────────────────────
// 3 orbits × 2 electrons each = 6 companies/services
const ELECTRONS = [
  { label: "ATOMS",         sub: "engenharia",    orbit: 0, phase: 0 },
  { label: "Copiloto",      sub: "finanças & IA", orbit: 0, phase: Math.PI },
  { label: "ACE",           sub: "estética",      orbit: 1, phase: 0.4 },
  { label: "Social IA",     sub: "conteúdo auto", orbit: 1, phase: Math.PI + 0.4 },
  { label: "EstúdioLooks",  sub: "moda & IA",     orbit: 2, phase: 1.1 },
  { label: "Atendimento",   sub: "WhatsApp 24/7", orbit: 2, phase: Math.PI + 1.1 },
] as const;

// Orbit tilt angles — matches SVG favicon (0°, 60°, 120°)
const ORBIT_TILTS = [0, Math.PI / 3, (2 * Math.PI) / 3];
// Angular speed — each orbit spins at different rate for visual interest
const ORBIT_SPEEDS = [0.0075, 0.0095, 0.0115];
const TRAIL_LEN = 32;

// ─── Geometry helpers ─────────────────────────────────────────────────────────
function ellipsePt(
  cx: number, cy: number,
  a: number, b: number,
  tilt: number, t: number
) {
  const cosT = Math.cos(tilt), sinT = Math.sin(tilt);
  const ex = a * Math.cos(t);
  const ey = b * Math.sin(t);
  return {
    x: cx + ex * cosT - ey * sinT,
    y: cy + ex * sinT + ey * cosT,
  };
}

// ─── Component ───────────────────────────────────────────────────────────────
export const MindMap = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cW = 0, cH = 0;
    let tick = 0;
    let intro = 0; // 0 → 1

    const angles = ELECTRONS.map(e => e.phase);
    const trails: Array<{ x: number; y: number }[]> = ELECTRONS.map(() => []);

    // ── Canvas resize ──────────────────────────────────────────────────────
    const resize = () => {
      const d = window.devicePixelRatio || 1;
      cW = canvas.offsetWidth;
      cH = canvas.offsetHeight;
      canvas.width  = cW * d;
      canvas.height = cH * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };

    // ── Orbit params (responsive) ─────────────────────────────────────────
    const orbit = (i: number) => {
      const R = Math.min(cW, cH) * 0.38;
      return { a: R, b: R * 0.30, tilt: ORBIT_TILTS[i] };
    };

    // "Depth" proxy: positive = in front of nucleus
    const depth = (orbitIdx: number, angle: number) => {
      const { a, b, tilt } = orbit(orbitIdx);
      const p = ellipsePt(cW / 2, cH / 2, a, b, tilt, angle);
      return (p.y - cH / 2) / (b || 1);
    };

    // ── Draw one orbit ellipse ─────────────────────────────────────────────
    const drawOrbit = (i: number, alpha: number) => {
      const cx = cW / 2, cy = cH / 2;
      const { a, b, tilt } = orbit(i);
      ctx.beginPath();
      for (let s = 0; s <= 72; s++) {
        const t = (s / 72) * Math.PI * 2;
        const p = ellipsePt(cx, cy, a, b, tilt, t);
        s === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.closePath();
      ctx.strokeStyle = rgba(G.r, G.g, G.b, alpha);
      ctx.lineWidth = 0.9;
      ctx.stroke();
    };

    // ── Draw one electron ─────────────────────────────────────────────────
    const drawElectron = (
      idx: number,
      label: string,
      sub: string,
      alpha: number
    ) => {
      const cx = cW / 2, cy = cH / 2;
      const orbitIdx = ELECTRONS[idx].orbit;
      const { a, b, tilt } = orbit(orbitIdx);
      const angle = angles[idx];
      const p = ellipsePt(cx, cy, a, b, tilt, angle);
      const d  = depth(orbitIdx, angle);
      const df = 0.55 + 0.45 * ((d + 1) / 2); // 0.55 back → 1.0 front
      const sz = 4.5 * (cW / 500) * df;

      // Glowing trail
      const trail = trails[idx];
      for (let i = 0; i < trail.length; i++) {
        const t = i / trail.length;
        const ta = t * 0.22 * df * alpha;
        if (ta < 0.005) continue;
        const ts = sz * 0.7 * t;
        const tg = ctx.createRadialGradient(trail[i].x, trail[i].y, 0, trail[i].x, trail[i].y, ts + 4);
        tg.addColorStop(0, rgba(G.r, G.g, G.b, ta));
        tg.addColorStop(1, rgba(G.r, G.g, G.b, 0));
        ctx.beginPath();
        ctx.arc(trail[i].x, trail[i].y, ts + 4, 0, Math.PI * 2);
        ctx.fillStyle = tg;
        ctx.fill();
      }

      // Outer glow
      const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, sz * 5);
      gr.addColorStop(0, rgba(G.r, G.g, G.b, 0.55 * df * alpha));
      gr.addColorStop(1, rgba(G.r, G.g, G.b, 0));
      ctx.beginPath();
      ctx.arc(p.x, p.y, sz * 5, 0, Math.PI * 2);
      ctx.fillStyle = gr; ctx.fill();

      // Core ball (lit from top-left)
      const ballG = ctx.createRadialGradient(
        p.x - sz * 0.4, p.y - sz * 0.4, 0,
        p.x, p.y, sz
      );
      ballG.addColorStop(0, rgba(W.r, W.g, W.b, alpha));
      ballG.addColorStop(1, rgba(G.r * 0.6, G.g * 0.6, G.b * 0.3, alpha));
      ctx.beginPath();
      ctx.arc(p.x, p.y, sz, 0, Math.PI * 2);
      ctx.fillStyle = ballG; ctx.fill();

      // Label — visible when electron is in front (depth > -0.4)
      if (d > -0.4 && alpha > 0.25) {
        const la = Math.max(0, Math.min(1, (d + 0.4) / 1.4)) * alpha;
        ctx.globalAlpha = la;

        const dx = p.x - cx, dy = p.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        // push label radially outward from electron
        const push = sz + 11;
        const lx = p.x + (dx / dist) * push;
        const ly = p.y + (dy / dist) * push;
        const isLeft = p.x < cx;

        ctx.textAlign = isLeft ? "right" : "left";
        const fScale = cW / 500;

        ctx.font = `500 ${Math.round(9.5 * fScale)}px ui-sans-serif, system-ui, sans-serif`;
        ctx.fillStyle = rgba(235, 228, 210, 0.9);
        ctx.textBaseline = "bottom";
        ctx.fillText(label, lx, ly);

        ctx.font = `300 ${Math.round(7.5 * fScale)}px ui-sans-serif, system-ui, sans-serif`;
        ctx.fillStyle = rgba(G.r, G.g, G.b, 0.55);
        ctx.textBaseline = "top";
        ctx.fillText(sub, lx, ly + 1);

        ctx.globalAlpha = 1;
      }
    };

    // ── Draw nucleus ──────────────────────────────────────────────────────
    const drawNucleus = (alpha: number) => {
      const cx = cW / 2, cy = cH / 2;
      const R = 24 * (cW / 500);
      const pulse = 1 + 0.05 * Math.sin(tick * 0.035);
      const r = R * pulse;

      // Atmosphere glow layers
      [5, 3.5, 2.5, 1.8].forEach((mult, i) => {
        const gg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * mult);
        const a0 = [0.10, 0.12, 0.14, 0.16][i] * alpha;
        gg.addColorStop(0, rgba(G.r, G.g, G.b, a0));
        gg.addColorStop(1, rgba(G.r, G.g, G.b, 0));
        ctx.beginPath();
        ctx.arc(cx, cy, r * mult, 0, Math.PI * 2);
        ctx.fillStyle = gg; ctx.fill();
      });

      // Outer ring
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.25, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(G.r, G.g, G.b, 0.18 * alpha);
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Ring
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(W.r, W.g, W.b, 0.45 * alpha);
      ctx.lineWidth = 1;
      ctx.stroke();

      // Sphere gradient (top-left light source)
      const ng = ctx.createRadialGradient(
        cx - r * 0.38, cy - r * 0.38, r * 0.05,
        cx, cy, r
      );
      ng.addColorStop(0,   rgba(W.r, W.g, W.b, 0.98 * alpha));
      ng.addColorStop(0.45, rgba(G.r, G.g, G.b, 0.90 * alpha));
      ng.addColorStop(1,   rgba(G.r * 0.55, G.g * 0.55, G.b * 0.18, 0.80 * alpha));
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = ng; ctx.fill();

      // Specular highlight
      const sh = ctx.createRadialGradient(
        cx - r * 0.35, cy - r * 0.35, 0,
        cx - r * 0.2, cy - r * 0.2, r * 0.45
      );
      sh.addColorStop(0, rgba(255, 252, 235, 0.45 * alpha));
      sh.addColorStop(1, rgba(255, 252, 235, 0));
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = sh; ctx.fill();
    };

    // ── Main loop ─────────────────────────────────────────────────────────
    const draw = () => {
      tick++;
      intro = Math.min(intro + 0.005, 1);

      ctx.clearRect(0, 0, cW, cH);

      const cx = cW / 2, cy = cH / 2;

      // Advance electrons
      ELECTRONS.forEach((e, i) => {
        angles[i] += ORBIT_SPEEDS[e.orbit];
        const { a, b, tilt } = orbit(e.orbit);
        const p = ellipsePt(cx, cy, a, b, tilt, angles[i]);
        trails[i].push({ x: p.x, y: p.y });
        if (trails[i].length > TRAIL_LEN) trails[i].shift();
      });

      // Orbits — staggered intro
      ORBIT_TILTS.forEach((_, i) => {
        const startAt = i * 0.12;
        const a = Math.max(0, Math.min(1, (intro - startAt) / 0.45)) * 0.22;
        if (a > 0) drawOrbit(i, a);
      });

      // Depth-sorted rendering (back electrons → nucleus → front electrons)
      const sorted = ELECTRONS.map((e, i) => ({
        i,
        d: depth(e.orbit, angles[i]),
      })).sort((a, b) => a.d - b.d);

      const eAlpha = Math.max(0, (intro - 0.35) / 0.65);

      // Back half
      sorted.filter(s => s.d <= 0).forEach(s => {
        drawElectron(s.i, ELECTRONS[s.i].label, ELECTRONS[s.i].sub, eAlpha);
      });

      // Nucleus
      const nAlpha = Math.min(1, intro / 0.22);
      if (nAlpha > 0) drawNucleus(nAlpha);

      // Front half
      sorted.filter(s => s.d > 0).forEach(s => {
        drawElectron(s.i, ELECTRONS[s.i].label, ELECTRONS[s.i].sub, eAlpha);
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    resize();
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
};
