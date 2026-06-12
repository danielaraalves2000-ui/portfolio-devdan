import { Instagram, Linkedin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/animations/easings";

const SOCIAL = [
  { href: "https://www.linkedin.com/in/andre-luiz-tomaz-358a4292/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://www.instagram.com/andretomazsd/", label: "Instagram", Icon: Instagram },
];

const VENTURES = ["ATOMS", "ACE", "EstúdioLooks"];

export const Footer = () => {
  const reduce = useReducedMotion();

  return (
    <footer className="relative pt-16 pb-10">
      {/* Hairline central */}
      <motion.div
        aria-hidden
        className="absolute top-0 inset-x-0 origin-center"
        style={{ height: "0.5px", background: "hsl(var(--border))" }}
        initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: EASE.expoInOut }}
      />

      <div className="container mx-auto px-6 max-w-5xl">

        {/* Topo — identidade + redes */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8 mb-12">

          {/* Assinatura */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE.expoOut }}
          >
            <p className="font-serif text-[18px] text-foreground/90 tracking-[-0.01em] mb-1">
              André Tomaz
            </p>
            <p className="text-[11px] tracking-[0.18em] uppercase text-primary/50 font-medium">
              Arquiteto de Sistemas
            </p>
          </motion.div>

          {/* Ventures */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE.expoOut }}
            className="flex flex-col gap-1.5"
          >
            <p className="text-[9px] tracking-[0.22em] uppercase text-muted-foreground/35 font-medium mb-1">
              Empresas
            </p>
            {VENTURES.map((v) => (
              <span
                key={v}
                className="text-[12px] text-muted-foreground/45 font-light tracking-wide hover:text-primary/70 transition-colors duration-300 cursor-default"
              >
                {v}
              </span>
            ))}
          </motion.div>

          {/* Social */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE.expoOut }}
            className="flex flex-col gap-2"
          >
            <p className="text-[9px] tracking-[0.22em] uppercase text-muted-foreground/35 font-medium mb-1">
              Redes
            </p>
            {SOCIAL.map(({ href, label, Icon }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[12px] text-muted-foreground/45 font-light hover:text-primary/80 transition-colors duration-300 group"
                whileHover={{ x: 3 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                {label}
              </motion.a>
            ))}
          </motion.div>

        </div>

        {/* Divisor */}
        <motion.div
          aria-hidden
          className="w-full origin-left mb-6"
          style={{ height: "0.5px", background: "hsl(var(--border) / 0.5)" }}
          initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: EASE.expoOut }}
        />

        {/* Base — copyright */}
        <motion.p
          initial={reduce ? undefined : { opacity: 0 }}
          whileInView={reduce ? undefined : { opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE.expoOut }}
          className="text-[10px] text-muted-foreground/30 font-light tracking-wide"
        >
          © {new Date().getFullYear()} André Tomaz · Todos os direitos reservados
        </motion.p>

      </div>
    </footer>
  );
};
