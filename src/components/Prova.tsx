import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { PressLine } from "@/components/motion/PressLine";
import { SectionAxis } from "@/components/motion/SectionAxis";
import { MindMap } from "@/components/ui/mind-map";
import { EASE } from "@/lib/animations/easings";

const titleStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

/* RISCO DE NEGAÇÃO sobre "de fora." — 0.3s após o título assentar */
const strikeLine: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 0.5, ease: EASE.expoOut, delay: 1.4 },
      opacity: { duration: 0.01, delay: 1.4 },
    },
  },
};

const paragraphIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE.expoOut },
  },
};

/* Régua da frase-diário — única frase destacada da página */
const diaryRuleIn: Variants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.8, ease: EASE.expoOut } },
};

const microIn: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE.expoOut },
  },
};

const SEAL_STROKE = "hsl(38 33% 70% / 0.30)";
const SEAL_ROWS = ["Escala 1:1", "Rev. contínua", "Status: em operação"];

export const Prova = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const sealSvgRef = useRef<SVGSVGElement>(null);
  const reduce = useReducedMotion();
  const [coarse] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches,
  );
  const parallaxOn = !reduce && !coarse;
  const staticSeal = !!reduce || coarse;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const yGlow = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  /* Selo de prancheta: moldura + divisórias desenhadas em sequência */
  useGSAP(
    () => {
      const svg = sealSvgRef.current;
      if (!svg || staticSeal) return;

      const paths = svg.querySelectorAll<SVGPathElement>("[data-seal-path]");
      gsap.fromTo(
        paths,
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 0.4,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: svg,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        },
      );
    },
    { dependencies: [staticSeal] },
  );

  return (
    <section id="prova" ref={sectionRef} className="py-28 relative overflow-hidden">
      {/* A luz desliza mais devagar que o texto */}
      <motion.div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          ...(parallaxOn ? { y: yGlow } : undefined),
          background:
            "radial-gradient(ellipse at 60% 50%, hsl(38 55% 52% / 0.04) 0%, transparent 65%)",
        }}
      />

      <SectionAxis />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16 items-stretch">

          {/* Coluna esquerda — título + texto + selo empilhados */}
          <div className="flex flex-col justify-between gap-10">
            <div>
              <motion.p
                initial={reduce ? undefined : { opacity: 0, y: 10 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, ease: EASE.expoOut }}
                className="text-[11px] tracking-[0.22em] uppercase font-medium text-primary/70 mb-5"
              >
                A prova
              </motion.p>

              <motion.h2
                initial={reduce ? "visible" : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.6 }}
                variants={titleStagger}
                className="font-serif text-foreground leading-[1.08] tracking-[-0.038em] mb-10"
                style={{ fontSize: "clamp(2rem, 4.8vw, 5.6rem)", fontWeight: 700 }}
              >
                <PressLine>
                  Eu não falo sobre isso{" "}
                  <em className="text-primary italic relative inline-block">
                    de fora.
                    <svg
                      aria-hidden
                      className="absolute left-0 top-[52%] w-full h-px overflow-visible"
                    >
                      <motion.line
                        x1="0" y1="0.5" x2="100%" y2="0.5"
                        stroke="hsl(38 33% 70% / 0.5)"
                        strokeWidth="1"
                        variants={strikeLine}
                      />
                    </svg>
                  </em>
                </PressLine>
                <PressLine>Eu opero assim.</PressLine>
              </motion.h2>

              <StaggerGroup stagger={0.12} className="space-y-5">
                <motion.div variants={paragraphIn}>
                  <p className="text-[16px] text-muted-foreground leading-[1.8] font-light" style={{ hyphens: "none" }}>
                    Nada aqui é teoria. Cada coisa que eu defendo já rodou — ou ainda roda — dentro das minhas próprias empresas, com folha de pagamento real e cliente real. O que não funciona, eu descarto. O que sobrevive vira método. O que o método prova, vira produto.
                  </p>
                </motion.div>

                {/* Frase-diário */}
                <motion.div variants={paragraphIn} className="relative pl-6">
                  <motion.span
                    aria-hidden
                    variants={diaryRuleIn}
                    className="absolute left-0 top-[3px] bottom-[3px] w-px origin-top"
                    style={{ background: "hsl(38 33% 70% / 0.40)" }}
                  />
                  <p className="text-[16px] text-foreground/80 leading-[1.8] font-light" style={{ hyphens: "none" }}>
                    Este site é onde eu documento isso em aberto — enquanto acontece.
                  </p>
                </motion.div>
              </StaggerGroup>
            </div>

            {/* Selo de prancheta — ancorado na base da coluna esquerda */}
            <div className="relative inline-block self-start" aria-hidden>
              <svg
                ref={sealSvgRef}
                width="176"
                height="67"
                viewBox="0 0 176 67"
                fill="none"
                className="block"
              >
                <path
                  d="M0.5 0.5 H175.5 V66.5 H0.5 Z"
                  data-seal-path
                  pathLength={1}
                  stroke={SEAL_STROKE}
                  strokeWidth="1"
                  style={{ strokeDasharray: 1, strokeDashoffset: staticSeal ? 0 : 1 }}
                />
                <path
                  d="M0.5 22.5 H175.5"
                  data-seal-path
                  pathLength={1}
                  stroke={SEAL_STROKE}
                  strokeWidth="1"
                  style={{ strokeDasharray: 1, strokeDashoffset: staticSeal ? 0 : 1 }}
                />
                <path
                  d="M0.5 44.5 H175.5"
                  data-seal-path
                  pathLength={1}
                  stroke={SEAL_STROKE}
                  strokeWidth="1"
                  style={{ strokeDasharray: 1, strokeDashoffset: staticSeal ? 0 : 1 }}
                />
              </svg>

              {staticSeal ? (
                <div className="absolute inset-0 grid grid-rows-3">
                  {SEAL_ROWS.map((row) => (
                    <span
                      key={row}
                      className="flex items-center px-3 text-[10px] leading-none tracking-[0.16em] uppercase font-medium text-primary/55"
                    >
                      {row}
                    </span>
                  ))}
                </div>
              ) : (
                <StaggerGroup
                  stagger={0.06}
                  delayChildren={0.7}
                  amount={0.5}
                  className="absolute inset-0 grid grid-rows-3"
                >
                  {SEAL_ROWS.map((row) => (
                    <motion.span
                      key={row}
                      variants={microIn}
                      className="flex items-center px-3 text-[10px] leading-none tracking-[0.16em] uppercase font-medium text-primary/55"
                    >
                      {row}
                    </motion.span>
                  ))}
                </StaggerGroup>
              )}
            </div>
          </div>

          {/* Coluna direita — cidade isométrica 3D, altura total */}
          <motion.div
            className="relative min-h-[420px] hidden lg:block"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: EASE.expoOut, delay: 0.3 }}
          >
            {/* Fade nas bordas */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none z-10"
              style={{
                background: "radial-gradient(ellipse at 50% 45%, transparent 38%, hsl(0 0% 4% / 0.9) 82%)",
              }}
            />
            <MindMap className="absolute inset-0 w-full h-full" />

            <div
              aria-hidden
              className="absolute bottom-4 left-0 right-0 flex justify-center z-20 pointer-events-none"
            >
              <span className="text-[9px] tracking-[0.25em] uppercase text-primary/25 font-medium">
                6 empresas · 1 ecossistema
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
