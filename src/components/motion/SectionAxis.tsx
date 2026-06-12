import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "@/lib/animations/gsap";

type SectionAxisProps = {
  className?: string;
};

/**
 * Segmento do eixo estrutural vertical (left 6vw) que atravessa a página.
 * Desenha-se com scrub conforme a seção entra no viewport — continuidade
 * com a linha do Hero. Reduced motion entrega o eixo já desenhado.
 */
export const SectionAxis = ({ className = "" }: SectionAxisProps) => {
  const lineRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useGSAP(
    () => {
      const el = lineRef.current;
      if (!el) return;

      if (reduce) {
        gsap.set(el, { scaleY: 1 });
        return;
      }

      gsap.fromTo(
        el,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "bottom 60%",
            scrub: 1,
          },
        },
      );
    },
    { dependencies: [reduce] },
  );

  return (
    <div
      ref={lineRef}
      aria-hidden
      className={`absolute top-0 left-[6vw] w-px h-full origin-top pointer-events-none ${className}`}
      style={{
        background:
          "linear-gradient(to bottom, hsl(38 33% 70% / 0.05), hsl(38 33% 70% / 0.16) 25%, hsl(38 33% 70% / 0.16) 75%, hsl(38 33% 70% / 0.05))",
      }}
    />
  );
};
