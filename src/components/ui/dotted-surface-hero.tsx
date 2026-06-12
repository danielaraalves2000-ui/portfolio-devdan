import { cn } from '@/lib/utils';
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

type DottedSurfaceHeroProps = Omit<React.ComponentProps<'div'>, 'ref'>;

/**
 * Variante da DottedSurface para o Hero:
 * - rAF pausado via IntersectionObserver quando a seção sai 100% do viewport
 * - menos partículas em telas pequenas
 * - frame estático único com prefers-reduced-motion
 */
export function DottedSurfaceHero({ className, ...props }: DottedSurfaceHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 768;

    const SEPARATION = 130;
    const AMOUNTX = small ? 26 : 45;
    const AMOUNTY = small ? 20 : 35;

    const scene = new THREE.Scene();

    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(55, w / h, 1, 10000);
    camera.position.set(0, 280, 1100);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Âmbar: rgb(200, 133, 46) — #C8852E
    const GOLD_R = 200 / 255;
    const GOLD_G = 133 / 255;
    const GOLD_B = 46 / 255;

    const geometry = new THREE.BufferGeometry();
    const total = AMOUNTX * AMOUNTY;
    const positions = new Float32Array(total * 3);
    const colors = new Float32Array(total * 3);

    let idx = 0;
    for (let ix = 0; ix < AMOUNTX; ix++) {
      for (let iy = 0; iy < AMOUNTY; iy++) {
        positions[idx * 3] = ix * SEPARATION - (AMOUNTX * SEPARATION) / 2;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = iy * SEPARATION - (AMOUNTY * SEPARATION) / 2;
        colors[idx * 3] = GOLD_R;
        colors[idx * 3 + 1] = GOLD_G;
        colors[idx * 3 + 2] = GOLD_B;
        idx++;
      }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 5,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    points.position.y = 190; // sobe o mar de pontos para ficar atrás das letras
    scene.add(points);

    let count = 0;
    let animationId = 0;
    let running = false;

    const renderFrame = () => {
      const pos = geometry.attributes.position.array as Float32Array;
      const col = geometry.attributes.color.array as Float32Array;

      let i = 0;
      for (let ix = 0; ix < AMOUNTX; ix++) {
        for (let iy = 0; iy < AMOUNTY; iy++) {
          const wave = Math.sin((ix + count) * 0.28) * 45 + Math.sin((iy + count) * 0.45) * 45;
          pos[i * 3 + 1] = wave;

          // brightness varies with wave height — peaks are brighter gold
          const t = (wave + 90) / 180; // 0..1
          col[i * 3] = GOLD_R * (0.4 + t * 0.6);
          col[i * 3 + 1] = GOLD_G * (0.4 + t * 0.6);
          col[i * 3 + 2] = GOLD_B * (0.4 + t * 0.6);
          i++;
        }
      }

      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.color.needsUpdate = true;

      renderer.render(scene, camera);
      count += 0.07;
    };

    const start = () => {
      if (running) return;
      running = true;
      const tick = () => {
        animationId = requestAnimationFrame(tick);
        renderFrame();
      };
      tick();
    };

    const stop = () => {
      if (!running) return;
      running = false;
      cancelAnimationFrame(animationId);
    };

    if (reduced) {
      renderFrame();
    } else {
      start();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return;
        if (entry.isIntersecting) {
          start();
        } else {
          stop();
        }
      },
      { threshold: 0 },
    );
    observer.observe(container);

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reduced) renderFrame();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      stop();
      cancelAnimationFrame(animationId);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn('pointer-events-none', className)}
      {...props}
    />
  );
}
