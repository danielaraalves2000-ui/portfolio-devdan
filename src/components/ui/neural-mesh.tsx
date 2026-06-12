import { useEffect, useRef } from "react";

interface Props {
  className?: string;
}

const GOLD = { r: 200, g: 169, b: 110 };
const NODE_COUNT = 38;
const MAX_DIST = 180;

function hex(r: number, g: number, b: number, a: number) {
  return `rgba(${r},${g},${b},${a})`;
}

export const NeuralMesh = ({ className }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0;

    // --- nodes on a slowly-rotating sphere ---
    type Node = {
      // spherical coords
      theta: number; phi: number;
      // projected 2d
      x: number; y: number; z: number;
      vTheta: number; vPhi: number;
      pulse: number; pulseSpeed: number;
      size: number;
    };

    type Packet = {
      from: number; to: number;
      t: number; speed: number;
      alpha: number;
    };

    const nodes: Node[] = Array.from({ length: NODE_COUNT }, () => ({
      theta: Math.random() * Math.PI * 2,
      phi: Math.acos(2 * Math.random() - 1),
      x: 0, y: 0, z: 0,
      vTheta: (Math.random() - 0.5) * 0.003,
      vPhi: (Math.random() - 0.5) * 0.002,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.02 + Math.random() * 0.03,
      size: 1.5 + Math.random() * 2.5,
    }));

    const packets: Packet[] = [];
    let rotY = 0;

    const project = (n: Node) => {
      const R = Math.min(W, H) * 0.35;
      const cx = W * 0.5, cy = H * 0.5;
      // rotate around Y axis
      const ox = Math.sin(n.phi) * Math.cos(n.theta);
      const oy = Math.cos(n.phi);
      const oz = Math.sin(n.phi) * Math.sin(n.theta);
      // apply rotY
      const rx = ox * Math.cos(rotY) + oz * Math.sin(rotY);
      const rz = -ox * Math.sin(rotY) + oz * Math.cos(rotY);
      n.x = cx + rx * R;
      n.y = cy + oy * R;
      n.z = rz; // -1..1
    };

    const resize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W * devicePixelRatio;
      canvas.height = H * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };

    const spawnPacket = () => {
      if (packets.length > 12) return;
      const from = Math.floor(Math.random() * NODE_COUNT);
      // find a nearby node
      const candidates: number[] = [];
      nodes.forEach((_, j) => {
        if (j === from) return;
        const dx = nodes[from].x - nodes[j].x;
        const dy = nodes[from].y - nodes[j].y;
        if (Math.sqrt(dx * dx + dy * dy) < MAX_DIST) candidates.push(j);
      });
      if (!candidates.length) return;
      const to = candidates[Math.floor(Math.random() * candidates.length)];
      packets.push({ from, to, t: 0, speed: 0.008 + Math.random() * 0.012, alpha: 1 });
    };

    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      rotY += 0.0015;
      nodes.forEach((n) => {
        n.theta += n.vTheta;
        n.phi += n.vPhi;
        n.pulse += n.pulseSpeed;
        project(n);
      });

      // edges
      for (let i = 0; i < NODE_COUNT; i++) {
        for (let j = i + 1; j < NODE_COUNT; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > MAX_DIST) continue;
          const depthFade = ((nodes[i].z + nodes[j].z) / 2 + 1) / 2; // 0..1
          const alpha = (1 - dist / MAX_DIST) * 0.18 * (0.3 + 0.7 * depthFade);
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = hex(GOLD.r, GOLD.g, GOLD.b, alpha);
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      // packets
      packets.forEach((p, idx) => {
        p.t += p.speed;
        if (p.t >= 1) {
          packets.splice(idx, 1);
          return;
        }
        const a = nodes[p.from];
        const b = nodes[p.to];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        const fade = Math.sin(p.t * Math.PI);
        const grd = ctx.createRadialGradient(x, y, 0, x, y, 6);
        grd.addColorStop(0, hex(GOLD.r, GOLD.g, GOLD.b, 0.9 * fade));
        grd.addColorStop(1, hex(GOLD.r, GOLD.g, GOLD.b, 0));
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
        // core dot
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = hex(255, 240, 200, fade);
        ctx.fill();
      });

      // nodes
      nodes.forEach((n) => {
        const depthScale = (n.z + 1) / 2; // 0..1
        const glowAlpha = (0.3 + 0.7 * depthScale) * (0.7 + 0.3 * Math.sin(n.pulse));
        const r = n.size * (0.6 + 0.4 * depthScale);

        // glow
        const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 5);
        grd.addColorStop(0, hex(GOLD.r, GOLD.g, GOLD.b, 0.25 * glowAlpha));
        grd.addColorStop(1, hex(GOLD.r, GOLD.g, GOLD.b, 0));
        ctx.beginPath();
        ctx.arc(n.x, n.y, r * 5, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // core
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = hex(GOLD.r, GOLD.g, GOLD.b, glowAlpha * 0.9);
        ctx.fill();
      });

      if (frame % 40 === 0) spawnPacket();
      frame++;
      rafRef.current = requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(() => { resize(); });
    ro.observe(canvas);
    resize();
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} style={{ display: "block", width: "100%", height: "100%" }} />;
};
