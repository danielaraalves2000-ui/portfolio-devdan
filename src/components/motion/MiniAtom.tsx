import { useEffect, useRef } from "react";

const G = { r: 200, g: 169, b: 110 };

// 3 tilts matching the favicon (0°, 60°, 120°)
const TILTS  = [0, Math.PI / 3, (2 * Math.PI) / 3];
const SPEEDS = [0.018, 0.024, 0.030];
const ARC    = Math.PI * 0.55; // length of the traveling "fio" arc

interface Props {
  size?: number;
}

export const MiniAtom = ({ size = 28 }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const D  = window.devicePixelRatio || 1;
    const S  = size;
    canvas.width  = S * D;
    canvas.height = S * D;
    ctx.scale(D, D);

    const cx   = S / 2;
    const cy   = S / 2;
    const orbA = S * 0.40;
    const orbB = S * 0.135;

    const heads = [0, Math.PI * 0.7, Math.PI * 1.4]; // staggered starts

    const ePoint = (tilt: number, t: number) => {
      const ex = orbA * Math.cos(t);
      const ey = orbB * Math.sin(t);
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      return { x: cx + ex * ct - ey * st, y: cy + ex * st + ey * ct };
    };

    const draw = () => {
      ctx.clearRect(0, 0, S, S);

      TILTS.forEach((tilt, i) => {
        heads[i] += SPEEDS[i];

        // ── Static orbit ring (very faint)
        ctx.beginPath();
        for (let s = 0; s <= 72; s++) {
          const t = (s / 72) * Math.PI * 2;
          const p = ePoint(tilt, t);
          s === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(${G.r},${G.g},${G.b},0.15)`;
        ctx.lineWidth   = 0.45;
        ctx.stroke();

        // ── Traveling "fio" — bright arc with fade-in/out
        const STEPS = 48;
        for (let s = 0; s < STEPS; s++) {
          const t0 = heads[i] - ARC + (s / STEPS) * ARC;
          const t1 = heads[i] - ARC + ((s + 1) / STEPS) * ARC;
          const p0 = ePoint(tilt, t0);
          const p1 = ePoint(tilt, t1);

          // Brightness peaks at the head (s = STEPS-1), zero at tail (s = 0)
          const frac = s / STEPS;
          // Ease: slow ramp-in, sharp bright near head
          const alpha = Math.pow(frac, 1.6) * 0.85;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(${G.r},${G.g},${G.b},${alpha})`;
          ctx.lineWidth   = 0.3 * frac + 0.15;
          ctx.lineCap     = "round";
          ctx.stroke();
        }

        // ── Glowing head dot
        const head = ePoint(tilt, heads[i]);
        const gr = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, S * 0.06);
        gr.addColorStop(0, `rgba(245,217,138,0.9)`);
        gr.addColorStop(1, `rgba(${G.r},${G.g},${G.b},0)`);
        ctx.beginPath();
        ctx.arc(head.x, head.y, S * 0.06, 0, Math.PI * 2);
        ctx.fillStyle = gr;
        ctx.fill();
      });

      // ── Nucleus — tiny pulsing dot
      const nucR = S * 0.07;
      const ng = ctx.createRadialGradient(cx - nucR * 0.3, cy - nucR * 0.3, 0, cx, cy, nucR);
      ng.addColorStop(0,   `rgba(245,217,138,0.95)`);
      ng.addColorStop(0.6, `rgba(${G.r},${G.g},${G.b},0.85)`);
      ng.addColorStop(1,   `rgba(90,65,15,0.7)`);
      ctx.beginPath();
      ctx.arc(cx, cy, nucR, 0, Math.PI * 2);
      ctx.fillStyle = ng;
      ctx.fill();

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [size]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{ width: `${size}px`, height: `${size}px`, display: "block", flexShrink: 0 }}
    />
  );
};
