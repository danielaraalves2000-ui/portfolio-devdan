import { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

interface Node {
  id: string;
  label: string;
  sub?: string;
  tier: 0 | 1 | 2;
}

interface Edge {
  from: string;
  to: string;
}

interface LivingOrgProps {
  nodes?: Node[];
  edges?: Edge[];
  className?: string;
}

const DEFAULT_NODES: Node[] = [
  { id: "andre",   label: "André Tomaz",   sub: "Arquiteto",     tier: 0 },
  { id: "atoms",   label: "ATOMS",         sub: "Engenharia",    tier: 1 },
  { id: "ace",     label: "ACE",           sub: "Estética",      tier: 1 },
  { id: "estudio", label: "EstúdioLooks",  sub: "Moda & IA",     tier: 1 },
  { id: "ai",      label: "IA",            sub: "Atendimento",   tier: 2 },
  { id: "av",      label: "Audiovisual",   sub: "Produção",      tier: 2 },
  { id: "lp",      label: "Landing Pages", sub: "Conversão",     tier: 2 },
];

const DEFAULT_EDGES: Edge[] = [
  { from: "andre",   to: "atoms"   },
  { from: "andre",   to: "ace"     },
  { from: "andre",   to: "estudio" },
  { from: "atoms",   to: "ai"      },
  { from: "atoms",   to: "lp"      },
  { from: "ace",     to: "av"      },
  { from: "ace",     to: "ai"      },
  { from: "estudio", to: "av"      },
];

const GOLD      = 0xc8b89a;
const GOLD_DIM  = 0x5a4a2e;
const GOLD_GLOW = 0xe8d4a0;
const BG        = new THREE.Color(0x0a0806);

type NodeMesh = THREE.Mesh & { userData: {
  id: string;
  tier: number;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  phase: number;
  baseY: number;
} };

/** Pulse ring that travels along each edge */
type Pulse = {
  obj: THREE.Mesh;
  edge: number; // index into edges
  t: number;    // 0–1 along edge
  speed: number;
};

export const LivingOrg = ({
  nodes = DEFAULT_NODES,
  edges = DEFAULT_EDGES,
  className = "",
}: LivingOrgProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const W = container.clientWidth;
    const H = container.clientHeight;

    /* ── Renderer ── */
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    /* ── Camera — orthographic top-down perspective ── */
    const F = 7;
    const aspect = W / H;
    const camera = new THREE.OrthographicCamera(-F * aspect, F * aspect, F, -F, 0.1, 100);
    camera.position.set(0, 18, 12);
    camera.lookAt(0, 0, 0);

    /* ── Layout positions ── */
    const positions: Record<string, THREE.Vector3> = {};

    // Tier 0: center
    positions["andre"] = new THREE.Vector3(0, 0, 0);

    // Tier 1: ring at radius 4
    const tier1 = nodes.filter((n) => n.tier === 1);
    tier1.forEach((n, i) => {
      const angle = (i / tier1.length) * Math.PI * 2 - Math.PI / 2;
      positions[n.id] = new THREE.Vector3(
        Math.cos(angle) * 3.8,
        0,
        Math.sin(angle) * 3.2,
      );
    });

    // Tier 2: further out, grouped near their tier-1 parent
    const tier2 = nodes.filter((n) => n.tier === 2);
    tier2.forEach((n, i) => {
      const angle = (i / tier2.length) * Math.PI * 2 + 0.4;
      positions[n.id] = new THREE.Vector3(
        Math.cos(angle) * 6.2,
        0,
        Math.sin(angle) * 5.0,
      );
    });

    /* ── Node meshes ── */
    const nodeMeshes: NodeMesh[] = [];
    const nodeIndex: Record<string, NodeMesh> = {};

    nodes.forEach((n) => {
      const pos = positions[n.id] ?? new THREE.Vector3();

      const r = n.tier === 0 ? 0.3 : n.tier === 1 ? 0.22 : 0.14;
      const geo = new THREE.SphereGeometry(r, 16, 12);
      const mat = new THREE.MeshBasicMaterial({
        color: n.tier === 0 ? GOLD_GLOW : n.tier === 1 ? GOLD : GOLD_DIM,
        transparent: true,
        opacity: n.tier === 0 ? 1 : n.tier === 1 ? 0.85 : 0.65,
      });
      const mesh = new THREE.Mesh(geo, mat) as NodeMesh;
      mesh.position.copy(pos);
      mesh.userData = {
        id: n.id,
        tier: n.tier,
        pos: pos.clone(),
        vel: new THREE.Vector3(),
        phase: Math.random() * Math.PI * 2,
        baseY: pos.y,
      };
      scene.add(mesh);
      nodeMeshes.push(mesh);
      nodeIndex[n.id] = mesh;

      // Glow ring
      const ringGeo = new THREE.RingGeometry(r + 0.08, r + 0.14, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: GOLD,
        transparent: true,
        opacity: n.tier === 0 ? 0.25 : 0.12,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.copy(pos);
      ring.position.y += 0.01;
      scene.add(ring);
    });

    /* ── Edge lines ── */
    const edgeLines: { line: THREE.Line; from: string; to: string }[] = [];

    edges.forEach(({ from, to }) => {
      const a = positions[from] ?? new THREE.Vector3();
      const b = positions[to]   ?? new THREE.Vector3();
      const mid = a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, 0.4, 0));
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const pts = curve.getPoints(32);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: GOLD_DIM,
        transparent: true,
        opacity: 0.22,
      });
      const line = new THREE.Line(geo, mat);
      scene.add(line);
      edgeLines.push({ line, from, to });
    });

    /* ── Pulse particles ── */
    const pulses: Pulse[] = [];
    const pulseGeo = new THREE.SphereGeometry(0.055, 8, 8);

    const spawnPulse = (edgeIdx: number) => {
      const mat = new THREE.MeshBasicMaterial({
        color: GOLD_GLOW,
        transparent: true,
        opacity: 0.9,
      });
      const mesh = new THREE.Mesh(pulseGeo, mat);
      scene.add(mesh);
      pulses.push({ obj: mesh, edge: edgeIdx, t: 0, speed: 0.004 + Math.random() * 0.003 });
    };

    // Stagger initial pulses
    edges.forEach((_, i) => setTimeout(() => spawnPulse(i), i * 600));

    /* ── Mouse ── */
    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width  - 0.5,
        y: (e.clientY - rect.top)  / rect.height - 0.5,
      };
    };
    window.addEventListener("mousemove", onMouseMove);

    /* ── Animation ── */
    let rafId = 0;
    let t = 0;
    let running = false;

    const curves = edges.map(({ from, to }) => {
      const a   = positions[from] ?? new THREE.Vector3();
      const b   = positions[to]   ?? new THREE.Vector3();
      const mid = a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, 0.4, 0));
      return new THREE.QuadraticBezierCurve3(a, mid, b);
    });

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      t += 0.01;

      // Camera gentle orbit from mouse
      const tx = mouseRef.current.x * 0.6;
      const tz = 12 + mouseRef.current.y * -2;
      camera.position.x += (tx - camera.position.x) * 0.04;
      camera.position.z += (tz - camera.position.z) * 0.04;
      camera.lookAt(0, 0, 0);

      // Node float
      nodeMeshes.forEach((mesh) => {
        const amp = mesh.userData.tier === 0 ? 0.08 : 0.05;
        mesh.position.y = mesh.userData.baseY + Math.sin(t * 1.5 + mesh.userData.phase) * amp;
        // Pulse scale on tier-0
        if (mesh.userData.tier === 0) {
          const s = 1 + Math.sin(t * 2) * 0.05;
          mesh.scale.setScalar(s);
        }
      });

      // Pulse travel
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed;
        if (p.t > 1) {
          scene.remove(p.obj);
          (p.obj.material as THREE.Material).dispose();
          pulses.splice(i, 1);
          // Respawn on same edge after a pause
          setTimeout(() => spawnPulse(p.edge), 800 + Math.random() * 2000);
          continue;
        }
        const pos = curves[p.edge].getPoint(p.t);
        p.obj.position.copy(pos);
        // Fade in/out at ends
        const fade = Math.sin(p.t * Math.PI);
        (p.obj.material as THREE.MeshBasicMaterial).opacity = fade * 0.95;
      }

      renderer.render(scene, camera);
    };

    /* ── IntersectionObserver ── */
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !running) {
          running = true;
          animate();
        } else if (!entry.isIntersecting && running) {
          running = false;
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.01 },
    );
    io.observe(container);

    /* ── Resize ── */
    const onResize = () => {
      const W = container.clientWidth;
      const H = container.clientHeight;
      const aspect = W / H;
      camera.left  = -F * aspect;
      camera.right =  F * aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(W, H);
    };
    window.addEventListener("resize", onResize);

    /* ── Cleanup ── */
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      scene.traverse((obj) => {
        if ("geometry" in obj) (obj as THREE.Mesh).geometry?.dispose();
        if ("material" in obj) {
          const m = (obj as THREE.Mesh).material;
          if (Array.isArray(m)) m.forEach((x) => x.dispose());
          else (m as THREE.Material)?.dispose();
        }
      });
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, [nodes, edges]);

  return <div ref={containerRef} className={cn("w-full h-full", className)} />;
};
