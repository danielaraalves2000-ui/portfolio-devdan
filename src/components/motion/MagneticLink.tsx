import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { type AnchorHTMLAttributes, type ReactNode, useRef, useState } from "react";

type MagneticLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  strength?: number;
};

/**
 * Versão <a> do gesto magnético — mesmo spring do MagneticButton,
 * mas semanticamente correto para links (mailto, âncoras).
 * Desligado em pointer:coarse e prefers-reduced-motion.
 */
export const MagneticLink = ({
  children,
  strength = 0.3,
  className,
  ...props
}: MagneticLinkProps) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const [fine] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches,
  );
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduce || !fine || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={className}
      {...(props as React.ComponentProps<typeof motion.a>)}
    >
      {children}
    </motion.a>
  );
};
