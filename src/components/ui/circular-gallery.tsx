import React, { useEffect, useRef, HTMLAttributes } from 'react';

const cn = (...classes: (string | undefined | null | false)[]) =>
  classes.filter(Boolean).join(' ');

export interface GalleryItem {
  label: string;
  sector: string;
  result: string;
  photo: { url: string; text: string; pos?: string };
  metrics?: { value: string; label: string }[];
  features?: string[];
}

interface CircularGalleryProps extends HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  radius?: number;
  autoRotateSpeed?: number;
  onItemClick?: (index: number) => void;
}

const CircularGallery = React.forwardRef<HTMLDivElement, CircularGalleryProps>(
  ({ items, className, radius = 480, autoRotateSpeed = 0.06, onItemClick, ...props }, ref) => {
    const rotationRef = useRef(0);
    const velocityRef = useRef(0);
    const isDraggingRef = useRef(false);
    const didDragRef = useRef(false);
    const lastXRef = useRef(0);
    const rafRef = useRef<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    // one ref per card slot
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const hintRef = useRef<HTMLDivElement>(null);

    const anglePerItem = 360 / items.length;

    // Coverflow billboardado: cards percorrem o arco mas sempre encaram o
    // usuário (sem rotateY no próprio card) — texto fica nítido, sem foreshortening.
    const applyTransforms = () => {
      const rot = rotationRef.current;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const itemAngle = i * anglePerItem;
        // ângulo relativo -180..180
        let rel = (itemAngle + rot) % 360;
        if (rel > 180) rel -= 360;
        if (rel < -180) rel += 360;
        const rad = (rel * Math.PI) / 180;

        const x = Math.sin(rad) * radius;
        const z = Math.cos(rad) * radius; // frente = +radius
        const depth = (z + radius) / (2 * radius); // 0 atrás .. 1 frente

        const norm = Math.abs(rel);
        const isFront = norm < 30;
        const scale = 0.68 + depth * 0.32;
        const opacity = Math.max(0.12, depth * depth);

        // translateZ traz a frente para z=0 (plano de foco nítido)
        card.style.transform =
          `translate(-50%, -50%) translateX(${x}px) translateZ(${z - radius}px) scale(${scale})`;
        card.style.opacity = String(opacity);
        card.style.zIndex = String(Math.round(z + radius));

        const inner = card.firstElementChild as HTMLElement | null;
        if (inner) {
          if (isFront) {
            inner.style.borderColor = 'hsl(38 33% 70% / 0.4)';
            inner.style.boxShadow = '0 0 40px hsl(38 33% 70% / 0.18)';
            inner.style.cursor = 'pointer';
          } else {
            inner.style.borderColor = 'hsl(38 33% 70% / 0.1)';
            inner.style.boxShadow = '0 8px 32px rgba(0,0,0,0.6)';
            inner.style.cursor = 'grab';
          }
          const hint = inner.querySelector<HTMLElement>('[data-hint]');
          if (hint) hint.style.display = isFront ? 'block' : 'none';
        }
      });
    };

    // RAF loop — only DOM writes, no React setState
    useEffect(() => {
      let lastTime = 0;
      const loop = (ts: number) => {
        const dt = Math.min((ts - lastTime) / 16.67, 3); // cap at 3x delta
        lastTime = ts;

        if (!isDraggingRef.current) {
          velocityRef.current *= Math.pow(0.92, dt);
          if (Math.abs(velocityRef.current) < 0.005) {
            velocityRef.current = 0;
            rotationRef.current -= autoRotateSpeed * dt;
          } else {
            rotationRef.current += velocityRef.current * dt;
          }
        }
        applyTransforms();
        rafRef.current = requestAnimationFrame(loop);
      };
      rafRef.current = requestAnimationFrame(loop);
      return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [autoRotateSpeed, items.length]);

    // Input handlers
    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;

      const onMouseDown = (e: MouseEvent) => {
        isDraggingRef.current = true;
        didDragRef.current = false;
        lastXRef.current = e.clientX;
        velocityRef.current = 0;
        el.style.cursor = 'grabbing';
      };
      const onMouseMove = (e: MouseEvent) => {
        if (!isDraggingRef.current) return;
        const dx = e.clientX - lastXRef.current;
        if (Math.abs(dx) > 3) didDragRef.current = true;
        velocityRef.current = dx * 0.25;
        rotationRef.current += dx * 0.25;
        lastXRef.current = e.clientX;
      };
      const onMouseUp = () => {
        isDraggingRef.current = false;
        el.style.cursor = 'grab';
      };
      const onTouchStart = (e: TouchEvent) => {
        isDraggingRef.current = true;
        didDragRef.current = false;
        lastXRef.current = e.touches[0].clientX;
        velocityRef.current = 0;
      };
      const onTouchMove = (e: TouchEvent) => {
        if (!isDraggingRef.current) return;
        const dx = e.touches[0].clientX - lastXRef.current;
        if (Math.abs(dx) > 3) didDragRef.current = true;
        velocityRef.current = dx * 0.25;
        rotationRef.current += dx * 0.25;
        lastXRef.current = e.touches[0].clientX;
      };
      const onTouchEnd = () => { isDraggingRef.current = false; };

      el.addEventListener('mousedown', onMouseDown);
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      el.addEventListener('touchstart', onTouchStart, { passive: true });
      el.addEventListener('touchmove', onTouchMove, { passive: true });
      el.addEventListener('touchend', onTouchEnd);
      el.style.cursor = 'grab';

      return () => {
        el.removeEventListener('mousedown', onMouseDown);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
        el.removeEventListener('touchstart', onTouchStart);
        el.removeEventListener('touchmove', onTouchMove);
        el.removeEventListener('touchend', onTouchEnd);
      };
    }, []);

    return (
      <div
        ref={(node) => {
          (containerRef as any).current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) (ref as any).current = node;
        }}
        role="region"
        aria-label="Galeria de casos"
        className={cn('relative w-full h-full flex items-center justify-center select-none', className)}
        style={{ perspective: '2200px' }}
        {...props}
      >
        {/* Plano dos cards — billboard, sem rotação 3D no card (texto nítido) */}
        <div
          ref={ringRef}
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {items.map((item, i) => {
            return (
              <div
                key={item.label}
                ref={(el) => { cardRefs.current[i] = el; }}
                className="absolute w-[240px] h-[340px] left-1/2 top-1/2"
                style={{
                  transform: 'translate(-50%, -50%)',
                  willChange: 'transform, opacity',
                  backfaceVisibility: 'hidden',
                }}
                onClick={() => {
                  if (!didDragRef.current && onItemClick) onItemClick(i);
                }}
              >
                {/* Inner card — border/shadow updated via DOM */}
                <div
                  className="relative w-full h-full rounded-sm overflow-hidden border bg-[hsl(0,0%,5%)] shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
                  style={{
                    borderColor: 'hsl(38 33% 70% / 0.1)',
                    willChange: 'box-shadow',
                    backfaceVisibility: 'hidden',
                    WebkitFontSmoothing: 'antialiased',
                    transform: 'translateZ(0)',
                  }}
                >
                  {/* Grid bg */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ backgroundImage: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='hsl(38 33%25 70%25 / 0.06)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e\")" }}
                  />
                  {/* Glow */}
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_30%_20%,hsl(38_55%_55%/0.10),transparent_60%)]" />
                  {/* Top hairline */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent pointer-events-none" />

                  {/* Number */}
                  <div className="absolute top-3 right-3 font-serif text-[10px] text-primary/20 font-bold select-none tracking-widest">
                    {String(i + 1).padStart(2, '0')}
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col p-4 gap-2.5">
                    <div>
                      <div className="w-5 h-px bg-primary/40 mb-2.5" />
                      <div className="text-[8px] tracking-[0.18em] uppercase text-primary/55 font-semibold mb-1">{item.sector}</div>
                      <h3 className="font-serif text-[15px] text-foreground leading-tight">{item.label}</h3>
                    </div>

                    {item.metrics && (
                      <div className="grid grid-cols-2 gap-1">
                        {item.metrics.map((m) => (
                          <div key={m.label} className="bg-primary/[0.04] border border-primary/[0.08] rounded-sm px-2 py-1.5">
                            <div className="font-serif text-[14px] text-primary leading-none">{m.value}</div>
                            <div className="text-[7px] text-muted-foreground/55 mt-0.5 leading-tight">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.features && (
                      <ul className="space-y-1 flex-1">
                        {item.features.map((f) => (
                          <li key={f} className="flex items-start gap-1.5 text-[8px] text-muted-foreground/65 leading-snug">
                            <span className="text-primary/40 mt-px shrink-0">—</span>
                            {f}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="border-t border-primary/[0.08] pt-1.5 mt-auto">
                      <p className="text-[8px] text-primary/55 leading-snug">{item.result}</p>
                      <div data-hint style={{ display: 'none' }} className="text-[7px] tracking-widest uppercase text-primary/45 mt-1">
                        ver detalhes →
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div
          ref={hintRef}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[9px] tracking-widest uppercase text-muted-foreground/30 pointer-events-none"
        >
          ← arraste para girar →
        </div>
      </div>
    );
  }
);

CircularGallery.displayName = 'CircularGallery';
export { CircularGallery };
