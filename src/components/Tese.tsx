import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { SectionVideoBackground } from "@/components/motion/SectionVideoBackground";
import { SectionAxis } from "@/components/motion/SectionAxis";
import { EASE } from "@/lib/animations/easings";

const GOLD = "hsl(38 33% 70%)";
const GOLD_DIM = "hsl(38 33% 70% / 0.22)";

/* ── Entrada de linha: sobe do chão ────────────────────────────────────────── */
const lineIn: Variants = {
  hidden: { y: "108%", rotate: 1.2, opacity: 0 },
  visible: {
    y: "0%",
    rotate: 0,
    opacity: 1,
    transition: { duration: 0.85, ease: EASE.expoOut },
  },
};

const titleContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

/* ── Bloco de parágrafo: clip-path abre de baixo ───────────────────────────── */
const blockIn: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)", opacity: 0, y: 18 },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: EASE.expoOut },
  },
};

const blocksContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16, delayChildren: 0.1 } },
};

/* ── Régua lateral pulsante ─────────────────────────────────────────────────── */
const rulerIn: Variants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.55, ease: EASE.expoOut } },
};

/* ── Cota (blueprint dim) ───────────────────────────────────────────────────── */
const cotaTickTop: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1, opacity: 1,
    transition: { pathLength: { duration: 0.22, ease: EASE.expoOut }, opacity: { duration: 0.01 } },
  },
};
const cotaLine: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1, opacity: 1,
    transition: { pathLength: { duration: 0.85, ease: EASE.expoOut, delay: 0.14 }, opacity: { duration: 0.01, delay: 0.14 } },
  },
};
const cotaTickBottom: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1, opacity: 1,
    transition: { pathLength: { duration: 0.22, ease: EASE.expoOut, delay: 0.82 }, opacity: { duration: 0.01, delay: 0.82 } },
  },
};

const signatureUnderline: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1, opacity: 1,
    transition: { pathLength: { duration: 0.65, ease: EASE.expoOut, delay: 0.45 }, opacity: { duration: 0.01, delay: 0.45 } },
  },
};

const paragraphs = [
  "A maioria cresce improvisando: mais uma pessoa pra cada problema, mais uma ferramenta pra cada sintoma — até o dono não conseguir mais carregar o que construiu.",
  "As empresas que vão ganhar não são as que mais trabalham. São as melhor desenhadas — onde o repetitivo roda sozinho e as pessoas fazem o que só elas sabem fazer.",
  "Não é futuro. Já acontece. A diferença é que essas empresas decidiram desenhar antes de construir.",
];

/* ── Pulso dourado na régua ─────────────────────────────────────────────────── */
const RulerPulse = () => (
  <span className="absolute inset-0 overflow-hidden">
    <motion.span
      className="absolute left-0 right-0 h-8 pointer-events-none"
      style={{
        background: `linear-gradient(to bottom, transparent, ${GOLD}, transparent)`,
        opacity: 0.55,
      }}
      initial={{ top: "-100%" }}
      animate={{ top: "110%" }}
      transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.4, ease: "linear" }}
    />
  </span>
);

export const Tese = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [coarse] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches,
  );
  const parallaxOn = !reduce && !coarse;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const yLeft = useTransform(scrollYProgress, [0, 1], [44, -44]);
  const yRight = useTransform(scrollYProgress, [0, 1], [88, -22]);

  const VP = { once: true, amount: 0.45 };

  return (
    <section id="tese" ref={sectionRef} className="py-16 relative">
      <SectionVideoBackground
        src="/video/tese-bg.mp4"
        poster="/video/tese-bg-poster.jpg"
        opacity={0.55}
      />
      <SectionAxis className="z-[1]" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-20 items-center">

          {/* ── Coluna esquerda — título ─────────────────────────────────────── */}
          <motion.div style={parallaxOn ? { y: yLeft } : undefined}>
            <motion.p
              initial={reduce ? undefined : { opacity: 0, y: 10 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={VP}
              transition={{ duration: 0.6, ease: EASE.expoOut }}
              className="text-[11px] tracking-[0.22em] uppercase font-medium text-primary/70 mb-5"
            >
              A tese
            </motion.p>

            <div className="relative">
              {/* Cota blueprint */}
              <motion.svg
                aria-hidden
                initial={reduce ? "visible" : "hidden"}
                whileInView="visible"
                viewport={VP}
                className="hidden sm:block absolute -left-6 top-1.5 bottom-1.5 w-3 overflow-visible"
              >
                <motion.line x1="3" y1="0.5" x2="9" y2="0.5" stroke={GOLD_DIM} strokeWidth="1" variants={cotaTickTop} />
                <motion.line x1="6" y1="0.5" x2="6" y2="100%" stroke={GOLD_DIM} strokeWidth="1" variants={cotaLine} />
                <motion.line x1="3" y1="100%" x2="9" y2="100%" stroke={GOLD_DIM} strokeWidth="1" variants={cotaTickBottom} />
              </motion.svg>

              <motion.h2
                initial={reduce ? "visible" : "hidden"}
                whileInView="visible"
                viewport={VP}
                variants={titleContainer}
                className="font-serif text-foreground leading-[1.05] tracking-[-0.038em]"
                style={{ fontSize: "clamp(1.75rem, 3.8vw, 4.3rem)", fontWeight: 700 }}
              >
                {/* Linha 1 */}
                <span className="block overflow-hidden">
                  <motion.span className="block" variants={lineIn}>
                    Toda empresa tem
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span className="block" variants={lineIn}>
                    um desenho.
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span className="block" variants={lineIn}>
                    Quase nenhuma{" "}
                  </motion.span>
                </span>
                {/* Linha com sublinhado signature */}
                <span className="block overflow-hidden">
                  <motion.span className="block" variants={lineIn}>
                    <em className="text-primary italic relative inline-block">
                      foi desenhada.
                      <svg
                        aria-hidden
                        className="absolute left-0 -bottom-1 w-full h-2 overflow-visible"
                        viewBox="0 0 100 8"
                        preserveAspectRatio="none"
                      >
                        <motion.line
                          x1="0" y1="4" x2="100" y2="4"
                          stroke="hsl(38 33% 70% / 0.45)"
                          strokeWidth="1"
                          vectorEffect="non-scaling-stroke"
                          variants={signatureUnderline}
                        />
                      </svg>
                    </em>
                  </motion.span>
                </span>
              </motion.h2>
            </div>
          </motion.div>

          {/* ── Coluna direita — parágrafos ──────────────────────────────────── */}
          <motion.div style={parallaxOn ? { y: yRight } : undefined}>
            <motion.div
              initial={reduce ? "visible" : "hidden"}
              whileInView="visible"
              viewport={VP}
              variants={blocksContainer}
              className="space-y-6"
            >
              {paragraphs.map((text, i) => (
                <motion.div
                  key={i}
                  variants={blockIn}
                  className="relative pl-5"
                >
                  {/* Régua lateral */}
                  <motion.span
                    aria-hidden
                    variants={rulerIn}
                    className="absolute left-0 top-[6px] bottom-[6px] w-px origin-top overflow-hidden"
                    style={{ background: GOLD_DIM }}
                  >
                    {!reduce && <RulerPulse />}
                  </motion.span>

                  <p
                    className="text-[15.5px] text-foreground/85 leading-[1.85] font-light tracking-[0.005em]"
                    style={{ hyphens: "none" } as React.CSSProperties}
                  >
                    {text}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
