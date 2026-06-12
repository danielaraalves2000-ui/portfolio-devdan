import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/animations/easings";

type UrbanGridProps = {
  className?: string;
  /** Render the grid fully drawn (reduced-motion / coarse pointer). */
  drawn?: boolean;
};

const STROKE = "hsl(38 33% 70% / 0.12)";

// 2 eixos viários + 1 avenida radial + 7 linhas de lote
const PATHS = [
  "M 0 62 H 100",
  "M 38 0 V 100",
  "M 38 62 L 100 10",
  "M 0 30 H 100",
  "M 0 46 H 100",
  "M 0 78 H 100",
  "M 0 90 H 100",
  "M 14 0 V 100",
  "M 58 0 V 100",
  "M 80 0 V 100",
];

export const UrbanGrid = ({ className, drawn = false }: UrbanGridProps) => (
  <svg
    aria-hidden
    className={cn("pointer-events-none", className)}
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    fill="none"
  >
    {PATHS.map((d, i) => (
      <motion.path
        key={d}
        d={d}
        stroke={STROKE}
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: drawn ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={
          drawn
            ? { duration: 0 }
            : { duration: 2.2, ease: EASE.expoOut, delay: 0.2 + i * 0.08 }
        }
      />
    ))}
  </svg>
);
