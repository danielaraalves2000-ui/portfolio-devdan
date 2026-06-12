import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { scrollToId } from "@/lib/animations/scroll";
import { EASE } from "@/lib/animations/easings";
import { DottedSurfaceHero } from "@/components/ui/dotted-surface-hero";
import { UrbanGrid } from "@/components/motion/UrbanGrid";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ArrowDown } from "lucide-react";
import { MiniAtom } from "@/components/motion/MiniAtom";

const GOLD = "hsl(38 52% 62%)";

const offsetTopWithin = (el: HTMLElement, ancestor: HTMLElement) => {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
};

type GlintEmProps = {
  children: string;
  reduce: boolean;
  underlineDelay: number;
};

/** <em> dourado com sublinhado que se desenha + uma única passada de luz (glint 1 de 3). */
const GlintEm = ({ children, reduce, underlineDelay }: GlintEmProps) => (
  <motion.em
    className="relative inline-block italic font-light"
    style={{
      backgroundColor: GOLD,
      backgroundImage: `linear-gradient(105deg, ${GOLD} 40%, hsl(45 70% 88%) 50%, ${GOLD} 60%)`,
      backgroundSize: "250% 100%",
      backgroundRepeat: "no-repeat",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }}
    initial={{ backgroundPosition: "200% 0%" }}
    animate={{ backgroundPosition: reduce ? "200% 0%" : "-50% 0%" }}
    transition={{ duration: 1.8, delay: 1.4, ease: EASE.sineInOut }}
  >
    {children}
    <svg
      aria-hidden
      className="absolute bottom-0 left-0 w-full overflow-visible"
      style={{ height: "0.06em" }}
      viewBox="0 0 100 2"
      preserveAspectRatio="none"
      fill="none"
    >
      <motion.line
        x1={0}
        y1={1}
        x2={100}
        y2={1}
        stroke="hsl(38 33% 70% / 0.45)"
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 0.6, ease: EASE.expoOut, delay: underlineDelay }
        }
      />
    </svg>
  </motion.em>
);

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const reduce = !!useReducedMotion();
  const [coarse] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches,
  );
  const still = reduce || coarse;

  const [tickTops, setTickTops] = useState<number[] | null>(null);

  useLayoutEffect(() => {
    const compute = () => {
      const section = sectionRef.current;
      const eyebrow = eyebrowRef.current;
      const cta = ctaRef.current;
      if (!section || !eyebrow || !cta) return;
      setTickTops([
        offsetTopWithin(eyebrow, section) + eyebrow.offsetHeight / 2,
        offsetTopWithin(cta, section) + cta.offsetHeight / 2,
      ]);
    };
    compute();
    if (document.fonts) document.fonts.ready.then(() => compute());
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  // Êxodo scrubado — duas velocidades opostas = profundidade ao sair
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const surfaceY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const surfaceOpacity = useTransform(scrollYProgress, [0, 1], [0.5, 0.15]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const goEcossistema = () => scrollToId("ecossistema");

  const ctaClass =
    "inline-flex items-center gap-3 text-[14px] font-medium text-foreground/80 hover:text-foreground transition-colors duration-300 group";

  const ctaInner = (
    <>
      <span
        className="relative inline-flex items-center justify-center w-10 h-10 rounded-full"
        style={{ background: "hsl(38 33% 70% / 0.05)" }}
      >
        <svg
          aria-hidden
          className="absolute inset-0 w-full h-full -rotate-90"
          viewBox="0 0 40 40"
          fill="none"
        >
          <motion.circle
            cx={20}
            cy={20}
            r={19.5}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            className="stroke-primary/30 group-hover:stroke-primary/60 transition-colors duration-300"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 0.8, delay: 0.5, ease: EASE.expoOut }
            }
          />
        </svg>
        <ArrowDown className="w-4 h-4 text-primary group-hover:translate-y-0.5 transition-transform duration-300" />
      </span>
      Conhecer o ecossistema
    </>
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-end overflow-hidden bg-background"
      style={{ paddingTop: "clamp(110px, 14vh, 170px)", paddingBottom: "clamp(72px, 8vw, 120px)" }}
    >
      {/* Background */}
      <div aria-hidden className="absolute inset-0 pointer-events-none z-0">
        {/* Malha urbana — atrás da superfície de pontos */}
        <motion.div
          className="absolute inset-0"
          style={{ y: still ? 0 : gridY }}
        >
          <UrbanGrid className="absolute inset-0 w-full h-full" drawn={still} />
        </motion.div>
        <div
          className="absolute top-0 right-0 w-[55vw] h-[55vw] rounded-full"
          style={{ background: "radial-gradient(circle at 80% 20%, hsl(38 55% 50% / 0.07) 0%, transparent 60%)", filter: "blur(80px)" }}
        />
        <motion.div
          className="absolute inset-0"
          style={{
            y: still ? 0 : surfaceY,
            opacity: still ? 0.5 : surfaceOpacity,
          }}
        >
          <DottedSurfaceHero className="absolute inset-0 w-full h-full" />
        </motion.div>
        <div
          className="absolute bottom-0 left-0 right-0 h-64"
          style={{ background: "linear-gradient(to top, hsl(0 0% 4%), transparent)" }}
        />
        <div className="absolute inset-0 bg-radial-vignette opacity-60" />
      </div>

      {/* Eixo cotado — linha vertical estrutural */}
      <motion.div
        aria-hidden
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.6, delay: 0.3, ease: EASE.expoOut }}
        className="absolute top-0 left-[6vw] w-px h-full origin-top pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent 10%, hsl(38 33% 70% / 0.12) 40%, transparent 90%)" }}
      />

      {/* Marcador de eixo "A" */}
      <div
        aria-hidden
        className="absolute left-[6vw] -translate-x-1/2 pointer-events-none"
        style={{ top: "clamp(88px, 12vh, 140px)" }}
      >
        <svg width={14} height={14} viewBox="0 0 14 14" fill="none" className="block -rotate-90">
          <motion.circle
            cx={7}
            cy={7}
            r={6.5}
            stroke="hsl(38 33% 70% / 0.4)"
            strokeWidth={1}
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 0.8, delay: 0.4, ease: EASE.expoOut }
            }
          />
        </svg>
        <motion.span
          className="absolute inset-0 flex items-center justify-center text-[10px] uppercase text-primary/60"
          style={{ letterSpacing: "0.2em", paddingLeft: "0.2em" }}
          initial={{ opacity: reduce ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: reduce ? 0 : 1.2, ease: EASE.expoOut }}
        >
          A
        </motion.span>
      </div>

      {/* Ticks de cota — alturas do eyebrow e do CTA */}
      {tickTops?.map((top, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute block h-px w-3 pointer-events-none"
          style={{ left: "6vw", top, background: "hsl(38 33% 70% / 0.3)" }}
          initial={{ scaleX: reduce ? 1 : 0, x: "-50%" }}
          animate={{ scaleX: 1, x: "-50%" }}
          transition={{
            duration: 0.5,
            delay: reduce ? 0 : 1.4 + i * 0.2,
            ease: EASE.expoOut,
          }}
        />
      ))}

      <motion.div
        className="container mx-auto px-6 relative z-10 max-w-5xl"
        style={{
          y: still ? 0 : textY,
          opacity: still ? 1 : textOpacity,
        }}
      >
        <div className="text-center mx-auto" style={{ maxWidth: "min(780px, 90vw)" }}>

          {/* Eyebrow */}
          <motion.p
            ref={eyebrowRef}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE.expoOut }}
            className="font-display text-[13px] font-semibold uppercase text-foreground tracking-[0.18em] flex items-center gap-2.5 mb-8"
          >
            <MiniAtom size={26} />
            André Tomaz
          </motion.p>

          {/* Headline impressa — linhas saindo da prensa */}
          <h1
            className="font-serif text-foreground leading-[1.08] tracking-[-0.04em] mb-10"
            style={{ fontSize: "clamp(2.6rem, 6.8vw, 7.5rem)", fontWeight: 700 }}
          >
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span
                className="block"
                style={{ transformOrigin: "50% 100%" }}
                initial={{ y: "110%", rotate: 1.5 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ duration: 1.1, delay: 0.15, ease: EASE.expoOut }}
              >
                Eu projetava{" "}
                <GlintEm reduce={reduce} underlineDelay={1.0}>
                  cidades.
                </GlintEm>
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span
                className="block"
                style={{ transformOrigin: "50% 100%" }}
                initial={{ y: "110%", rotate: 1.5 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ duration: 1.1, delay: 0.32, ease: EASE.expoOut }}
              >
                Hoje projeto{" "}
                <GlintEm reduce={reduce} underlineDelay={1.2}>
                  empresas.
                </GlintEm>
              </motion.span>
            </span>
          </h1>

          {/* Sub-headline — must never exceed headline width */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE.expoOut }}
            className="text-muted-foreground/80 leading-[1.75] mx-auto mb-12"
            style={{ fontSize: "clamp(15px, 1.35vw, 18px)", maxWidth: "52ch" }}
          >
            Fui arquiteto. Hoje sou engenheiro de IA aplicada. Implementamos o que resolve de verdade:{" "}
            <span className="text-foreground/85 font-normal">atendimento com IA, criação audiovisual, landing pages e aplicativos.</span>{" "}
            Projeto rodando ou não conta.
          </motion.p>

          {/* CTA */}
          <motion.div
            ref={ctaRef}
            className="flex justify-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: EASE.expoOut }}
          >
            {still ? (
              <button onClick={goEcossistema} className={ctaClass}>
                {ctaInner}
              </button>
            ) : (
              <MagneticButton
                onClick={goEcossistema}
                strength={0.3}
                className={ctaClass}
              >
                {ctaInner}
              </MagneticButton>
            )}
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
};
