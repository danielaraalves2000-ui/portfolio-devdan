import { motion, useReducedMotion, type Variants } from "framer-motion";
import { type ReactNode } from "react";
import { EASE } from "@/lib/animations/easings";

/**
 * A IMPRESSÃO: linha tipográfica que emerge de uma máscara overflow-hidden,
 * como manchete saindo da prensa. Sempre y 110% → 0 + rotate 1.5deg → 0,
 * expoOut — nunca bouncy. O pai (motion.h2) orquestra via variants/stagger.
 */
export const pressIn: Variants = {
  hidden: { y: "110%", rotate: 1.5 },
  visible: {
    y: 0,
    rotate: 0,
    transition: { duration: 1.1, ease: EASE.expoOut },
  },
};

type PressLineProps = {
  children: ReactNode;
  className?: string;
};

export const PressLine = ({ children, className = "" }: PressLineProps) => {
  const reduce = useReducedMotion();

  if (reduce) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    /* pb/-mb compensam o clip de descendentes na máscara com leading apertado */
    <span className={`block overflow-hidden pb-[0.2em] -mb-[0.2em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        style={{ transformOrigin: "0% 100%" }}
        variants={pressIn}
      >
        {children}
      </motion.span>
    </span>
  );
};
