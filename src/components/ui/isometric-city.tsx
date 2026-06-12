import { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

interface IsometricCityProps {
  className?: string;
}

type Building = { x: number; z: number; w: number; d: number; h: number; brightness: number };

const BUILDINGS: Building[] = [
  { x: -3.5, z: -3.5, w: 1.4, d: 1.4, h: 4.5, brightness: 0.9 },
  { x: -1.2, z: -3.2, w: 1.0, d: 1.2, h: 2.0, brightness: 0.6 },
  { x: 1.4,  z: -3.5, w: 1.6, d: 1.6, h: 5.5, brightness: 1.0 }, // tallest — ATOMS
  { x: 3.5,  z: -2.5, w: 1.0, d: 1.0, h: 1.8, brightness: 0.5 },
  { x: -3.5, z: -0.5, w: 1.2, d: 1.8, h: 2.8, brightness: 0.7 },
  { x: -1.0, z: -0.8, w: 2.0, d: 2.0, h: 3.5, brightness: 0.85 }, // central hub
  { x: 2.2,  z: -0.5, w: 1.2, d: 1.2, h: 2.2, brightness: 0.65 },
  { x: 3.8,  z: 0.8,  w: 0.9, d: 0.9, h: 1.2, brightness: 0.4  },
  { x: -3.2, z: 2.8,  w: 1.4, d: 1.4, h: 3.2, brightness: 0.75 },
  { x: -0.5, z: 3.0,  w: 1.6, d: 1.0, h: 1.6, brightness: 0.55 },
  { x: 2.5,  z: 3.2,  w: 1.4, d: 1.4, h: 4.0, brightness: 0.88 },
];

// Ground connections: [from index, to index]
const CONNECTIONS: [number, number][] = [
  [0, 4], [1, 5], [2, 5], [3, 6], [4, 5], [5, 6],
  [5, 8], [5, 9], [6, 10], [8, 9], [9, 10],
];

export const IsometricCity = ({ className = "" }: IsometricCityProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetRotRef = useRef({ y: 0, tilt: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    /* ── Renderer ── */
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const W = container.clientWidth;
    const H = container.clientHeight;
    renderer.setSize(W, H);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    /* ── Scene ── */
    const scene = new THREE.Scene();

    /* ── Orthographic isometric camera ── */
    const F = 9; // frustum half-size
    const aspect = W / H;
    const camera = new THREE.OrthographicCamera(
      -F * aspect, F * aspect, F, -F, 0.1, 200,
    );
    // Classic isometric angle
    camera.position.set(14, 14, 14);
    camera.lookAt(0, 1.5, 0);

    /* ── Group ── */
    const group = new THREE.Group();
    scene.add(group);

    /* ── Buildings ── */
    const goldBase = new THREE.Color(0xc8b89a); // hsl(38 33% 70%)

    BUILDINGS.forEach(({ x, z, w, d, h, brightness }) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const edges = new THREE.EdgesGeometry(geo);
      const color = goldBase.clone().multiplyScalar(brightness * 0.9);
      const mat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.55 + brightness * 0.3,
      });
      const mesh = new THREE.LineSegments(edges, mat);
      mesh.position.set(x, h / 2, z);
      group.add(mesh);

      // Rooftop beacon on tall buildings
      if (h > 3.5) {
        const sphereGeo = new THREE.SphereGeometry(0.07, 6, 6);
        const sphereMat = new THREE.MeshBasicMaterial({
          color: 0xd4aa70,
          transparent: true,
          opacity: 0.9,
        });
        const beacon = new THREE.Mesh(sphereGeo, sphereMat);
        beacon.position.set(x, h + 0.1, z);
        beacon.userData.beacon = true;
        beacon.userData.baseY = h + 0.1;
        group.add(beacon);
      }
    });

    /* ── Ground connections ── */
    CONNECTIONS.forEach(([a, b]) => {
      const pa = BUILDINGS[a];
      const pb = BUILDINGS[b];
      const points = [
        new THREE.Vector3(pa.x, 0.06, pa.z),
        new THREE.Vector3(pb.x, 0.06, pb.z),
      ];
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      const mat = new THREE.LineBasicMaterial({
        color: 0x6b5a3e,
        transparent: true,
        opacity: 0.3,
      });
      group.add(new THREE.Line(geo, mat));
    });

    /* ── Ground grid ── */
    const gridGeo = new THREE.BufferGeometry();
    const gridLines: number[] = [];
    const GRID_SIZE = 10;
    const GRID_STEP = 2;
    for (let i = -GRID_SIZE; i <= GRID_SIZE; i += GRID_STEP) {
      gridLines.push(-GRID_SIZE, 0, i,  GRID_SIZE, 0, i);
      gridLines.push(i, 0, -GRID_SIZE,  i, 0, GRID_SIZE);
    }
    gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(gridLines, 3));
    const gridMat = new THREE.LineBasicMaterial({
      color: 0x2a2018,
      transparent: true,
      opacity: 0.7,
    });
    group.add(new THREE.LineSegments(gridGeo, gridMat));

    /* ── Mouse ── */
    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: ((e.clientX - rect.left) / rect.width  - 0.5) * 2,
        y: ((e.clientY - rect.top)  / rect.height - 0.5) * 2,
      };
    };
    window.addEventListener("mousemove", onMouseMove);

    /* ── Animation ── */
    let rafId = 0;
    let t = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      t += 0.008;

      // Smooth lerp toward mouse target
      targetRotRef.current.y  += (mouseRef.current.x * 0.35  - targetRotRef.current.y)  * 0.04;
      targetRotRef.current.tilt += (mouseRef.current.y * -0.12 - targetRotRef.current.tilt) * 0.04;

      group.rotation.y = t * 0.12 + targetRotRef.current.y;

      // Beacons pulse
      group.children.forEach((obj) => {
        if (obj instanceof THREE.Mesh && obj.userData.beacon) {
          obj.position.y = obj.userData.baseY + Math.sin(t * 2.5 + obj.userData.baseY) * 0.08;
          (obj.material as THREE.MeshBasicMaterial).opacity =
            0.6 + 0.4 * Math.sin(t * 3 + obj.userData.baseY);
        }
      });

      camera.position.y = 14 + targetRotRef.current.tilt * 2;
      camera.lookAt(0, 1.5, 0);

      renderer.render(scene, camera);
    };

    /* ── Pause off-screen ── */
    let running = false;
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
      camera.left   = -F * aspect;
      camera.right  =  F * aspect;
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
        if ("geometry" in obj) (obj as THREE.LineSegments).geometry?.dispose();
        if ("material" in obj) {
          const m = (obj as THREE.LineSegments).material;
          if (Array.isArray(m)) m.forEach((x) => x.dispose());
          else (m as THREE.Material)?.dispose();
        }
      });
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn("w-full h-full", className)}
    />
  );
};
