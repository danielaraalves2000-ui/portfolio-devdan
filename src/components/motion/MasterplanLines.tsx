import { useLayoutEffect, useRef, type RefObject } from "react";

type MasterplanLinesProps = {
  containerRef: RefObject<HTMLDivElement>;
};

const STROKE = "hsl(38 33% 70% / 0.3)";

/**
 * Eixos do masterplan: tronco vertical do h2 ao card ATOMS, bifurcando em
 * 2 ramais ortogonais (90°) até ACE e EstúdioLooks — diagrama de infraestrutura.
 * Coordenadas medidas via getBoundingClientRect + ResizeObserver; o desenho
 * (strokeDashoffset, pathLength normalizado a 1) é orquestrado pela timeline
 * GSAP da seção Ecossistema. Oculto em mobile (grid empilha).
 */
export const MasterplanLines = ({ containerRef }: MasterplanLinesProps) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const svg = svgRef.current;
    if (!container || !svg) return;

    const measure = () => {
      const c = container.getBoundingClientRect();
      if (c.width === 0 || c.height === 0) return;

      const header = container.querySelector<HTMLElement>('[data-mp="header"]');
      const atoms = container.querySelector<HTMLElement>('[data-mp="atoms"]');
      const ace = container.querySelector<HTMLElement>('[data-mp="ace"]');
      const looks = container.querySelector<HTMLElement>('[data-mp="looks"]');
      if (!header || !atoms || !ace || !looks) return;

      const rel = (el: HTMLElement) => {
        const b = el.getBoundingClientRect();
        return {
          top: b.top - c.top,
          bottom: b.bottom - c.top,
          cx: b.left - c.left + b.width / 2,
        };
      };

      const h = rel(header);
      const a = rel(atoms);
      const e = rel(ace);
      const l = rel(looks);

      const x = a.cx;
      const busY = a.bottom + (Math.min(e.top, l.top) - a.bottom) / 2;

      svg.setAttribute("viewBox", `0 0 ${c.width} ${c.height}`);

      svg
        .querySelector(".mp-trunk")
        ?.setAttribute("d", `M ${x} ${h.bottom + 14} L ${x} ${a.top - 2}`);

      const branches = svg.querySelectorAll(".mp-branch");
      branches[0]?.setAttribute(
        "d",
        `M ${x} ${a.bottom + 2} L ${x} ${busY} L ${e.cx} ${busY} L ${e.cx} ${e.top - 2}`,
      );
      branches[1]?.setAttribute(
        "d",
        `M ${x} ${a.bottom + 2} L ${x} ${busY} L ${l.cx} ${busY} L ${l.cx} ${l.top - 2}`,
      );

      const nodePos: [number, number][] = [
        [x, a.top - 2],
        [x, busY],
        [e.cx, e.top - 2],
        [l.cx, l.top - 2],
      ];
      svg.querySelectorAll(".mp-node").forEach((node, i) => {
        node.setAttribute("cx", String(nodePos[i][0]));
        node.setAttribute("cy", String(nodePos[i][1]));
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [containerRef]);

  return (
    <svg
      ref={svgRef}
      aria-hidden
      className="absolute inset-0 w-full h-full pointer-events-none hidden sm:block"
      fill="none"
      preserveAspectRatio="none"
    >
      <path
        className="mp-trunk"
        stroke={STROKE}
        strokeWidth={1}
        pathLength={1}
        strokeDasharray={1}
      />
      <path
        className="mp-branch"
        stroke={STROKE}
        strokeWidth={1}
        pathLength={1}
        strokeDasharray={1}
      />
      <path
        className="mp-branch"
        stroke={STROKE}
        strokeWidth={1}
        pathLength={1}
        strokeDasharray={1}
      />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          className="mp-node"
          r={2.5}
          fill="hsl(0 0% 4%)"
          stroke="hsl(38 33% 70% / 0.55)"
          strokeWidth={1}
        />
      ))}
    </svg>
  );
};
