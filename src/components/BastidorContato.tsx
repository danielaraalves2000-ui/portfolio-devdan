import { useRef, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { PressLine } from "@/components/motion/PressLine";
import { EASE } from "@/lib/animations/easings";

const titleStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/* 3a e última ocorrência do RISCO sob tipografia — assinatura sob o em */
const signatureUnderline: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.7, delay: 0.5, ease: EASE.expoOut },
  },
};

/* Diário de obra — linha vertical da timeline */
const timelineDraw: Variants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.9, ease: EASE.expoOut } },
};

/* Lançamentos do diário */
const diaryEntry: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE.expoOut } },
};

/* Tick de cota de 8px na altura de cada lançamento */
const tickDraw: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.5, delay: 0.15, ease: EASE.expoOut } },
};

/* Assinatura do documento — hairline, glint 3 de 3, texto */
const signatureHairline: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 1.2, ease: EASE.expoOut } },
};

const signatureGlint: Variants = {
  hidden: { left: "0%" },
  visible: {
    left: "110%",
    transition: { duration: 1, delay: 1.05, ease: EASE.sineInOut },
  },
};

const signatureText: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 1.45, ease: EASE.expoOut },
  },
};

const DIARY_LINKS = [
  { href: "https://www.instagram.com/andretomazsd/", label: "Instagram", Icon: Instagram },
  { href: "https://www.linkedin.com/in/andre-luiz-tomaz-358a4292/", label: "LinkedIn", Icon: Linkedin },
];

export const BastidorContato = () => {
  const reduce = useReducedMotion();
  const axisRef = useRef<HTMLDivElement>(null);
  const [axisDone, setAxisDone] = useState(false);

  /* Fim do eixo estrutural — o segmento left 6vw fecha a prancha aqui */
  useGSAP(
    () => {
      const el = axisRef.current;
      if (!el) return;

      if (reduce) {
        gsap.set(el, { scaleY: 1 });
        setAxisDone(true);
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
            end: "bottom 78%",
            scrub: 1,
            onUpdate: (self) => {
              if (self.progress > 0.98) setAxisDone(true);
            },
          },
        },
      );
    },
    { dependencies: [reduce] },
  );

  return (
    <section id="contato" className="py-28 relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 30% 60%, hsl(38 55% 52% / 0.04) 0%, transparent 65%)" }}
      />

      {/* Eixo estrutural — último segmento, com marcador de fim */}
      <div aria-hidden className="absolute top-0 left-[6vw] h-full w-px pointer-events-none">
        <div
          ref={axisRef}
          className="w-px h-[calc(100%-3.5rem)] origin-top"
          style={{
            background:
              "linear-gradient(to bottom, hsl(38 33% 70% / 0.05), hsl(38 33% 70% / 0.16) 25%, hsl(38 33% 70% / 0.16) 75%, hsl(38 33% 70% / 0.16))",
          }}
        />
        {/* Marcador de fim — círculo + tick perpendicular: a prancha está fechada */}
        <div className="absolute bottom-14 left-1/2" style={{ transform: "translateX(-50%)" }}>
          <motion.div
            initial={false}
            animate={{ scale: axisDone ? 1 : 0 }}
            transition={{ duration: 0.4, ease: EASE.spring }}
            className="relative flex items-center justify-center"
          >
            <span
              className="block w-2.5 h-2.5 rounded-full border border-primary/50"
              style={{ background: "hsl(0 0% 4%)" }}
            />
            <span
              className="absolute left-1/2 top-1/2 w-4 h-px bg-primary/40"
              style={{ transform: "translate(-50%, -50%)" }}
            />
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* Bastidor — chega com inércia pesada, sem blur */}
          <Reveal distance={50} blur={false} duration={1.2}>
            <p className="text-[11px] tracking-[0.22em] uppercase font-medium text-primary/70 mb-5">
              O bastidor
            </p>
            <h2 className="font-serif text-3xl sm:text-[42px] text-foreground leading-[1.1] tracking-[-0.02em] mb-8">
              <motion.span className="block" variants={titleStagger}>
                <PressLine>A obra é documentada</PressLine>
                <PressLine>
                  <em className="text-primary italic relative inline-block">
                    em público.
                    <svg
                      aria-hidden
                      className="absolute left-0 -bottom-[0.08em] w-full h-[0.18em] overflow-visible"
                      viewBox="0 0 100 8"
                      preserveAspectRatio="none"
                    >
                      <motion.path
                        d="M 2 4.5 C 28 1.5, 64 6.5, 98 3"
                        fill="none"
                        stroke="hsl(38 33% 70% / 0.45)"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        variants={signatureUnderline}
                      />
                    </svg>
                  </em>
                </PressLine>
              </motion.span>
            </h2>
            <p className="text-[16px] text-muted-foreground/75 leading-[1.8] font-light mb-10">
              O que eu aprendo montando isso — o que funcionou, o que quebrou, o que eu faria diferente — eu público. Se quiser acompanhar enquanto acontece:
            </p>

            {/* Diário de obra — timeline vertical com ticks de cota */}
            <div className="relative pl-7">
              <motion.div
                aria-hidden
                className="absolute left-0 top-1 bottom-1 w-px origin-top bg-primary/20"
                variants={timelineDraw}
              />
              <StaggerGroup stagger={0.1} className="flex flex-col gap-4">
                {DIARY_LINKS.map(({ href, label, Icon }) => (
                  <motion.div key={label} className="relative" variants={diaryEntry}>
                    <motion.span
                      aria-hidden
                      className="absolute -left-7 top-1/2 w-2 h-px origin-left bg-primary/40"
                      variants={tickDraw}
                    />
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 text-[14px] text-muted-foreground/70 hover:text-foreground transition-colors duration-300 group"
                    >
                      <span className="flex items-center justify-center w-8 h-8 rounded-full border border-border/40 group-hover:border-primary/60 group-hover:shadow-[0_0_16px_hsl(38_33%_70%/0.15)] transition-[border-color,box-shadow] duration-[400ms]">
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      {label}
                      <span className="text-primary/50 group-hover:text-primary transition-colors">→</span>
                    </a>
                  </motion.div>
                ))}
              </StaggerGroup>
            </div>
          </Reveal>

          {/* Contato — chega atrasado, como página de papel grosso */}
          <Reveal distance={70} delay={0.2} blur={false} duration={1.2}>
            <p className="text-[11px] tracking-[0.22em] uppercase font-medium text-primary/70 mb-5">
              Contato direto
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-foreground leading-[1.15] tracking-[-0.02em] mb-6">
              E se fizer sentido conversarmos.
            </h3>
            <p className="text-[15px] text-muted-foreground/70 leading-[1.8] font-light mb-10">
              Sobre negócio, parceria ou uma ideia que não te deixa em paz:
            </p>

            {/* Magnetismo 2 de 2 — reservado ao CTA de maior valor */}
            <MagneticLink
              href="mailto:andre@andretomaz.com"
              strength={0.3}
              className="inline-flex items-center gap-3 text-[14px] font-medium text-foreground/80 hover:text-foreground transition-colors duration-300 group"
            >
              <span
                className="flex items-center justify-center w-10 h-10 rounded-full border border-primary/30 group-hover:border-primary/60 group-hover:shadow-[0_0_16px_hsl(38_33%_70%/0.15)] transition-[border-color,box-shadow] duration-[400ms]"
                style={{ background: "hsl(38 33% 70% / 0.05)" }}
              >
                <Mail className="w-4 h-4 text-primary" />
              </span>
              Falar com o André
            </MagneticLink>

            {/* Assinatura do documento — hairline + glint 3 de 3 */}
            <motion.div
              className="mt-16"
              initial={reduce ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
            >
              <div className="relative h-px overflow-hidden" aria-hidden>
                <motion.div
                  className="absolute inset-0 origin-left bg-border/30"
                  variants={signatureHairline}
                />
                <motion.div
                  className="absolute top-0 bottom-0 w-20 -ml-20"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, hsl(45 60% 85% / 0.9), transparent)",
                  }}
                  variants={signatureGlint}
                />
              </div>
              <motion.p
                variants={signatureText}
                className="pt-8 text-[12px] text-muted-foreground/40 font-light leading-relaxed tracking-wide"
              >
                André Tomaz · Arquiteto de Sistemas
                <br />
                ATOMS · ACE · EstúdioLooks
              </motion.p>
            </motion.div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};
