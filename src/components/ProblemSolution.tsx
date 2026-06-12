import { useRef } from "react";
import { motion } from "framer-motion";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { Reveal } from "@/components/motion/Reveal";
import { fadeUp } from "@/lib/animations/variants";

export const ProblemSolution = () => {
  const bad = [
    "Você cresceu, mas a operação virou você. Todo processo depende da sua presença para funcionar.",
    "Seu time está afogado fazendo o que deveria ser automático — atendimento no braço, cobrança manual, follow-up no WhatsApp.",
    "Você tentou ferramenta. Tentou processo. O problema continua o mesmo: a operação não escala sem contratar mais.",
    "Todo domingo à noite, a sensação de que segunda vai ser igual à última — apagando incêndio, sem avançar.",
  ];
  const good = [
    "Mapeamos onde a IA paga a conta antes de propor qualquer solução — gargalo real, não hipótese.",
    "Implantamos o que funciona agora: atendimento automático, follow-up ativo, cobrança sem humano no meio.",
    "Arquitetura em camadas — começa pelo que gera ROI imediato, expande conforme você cresce.",
    "Em até 6 semanas, você opera com mais inteligência e menos dependência de pessoas para cada passo.",
  ];

  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section id="problema" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] rounded-full blur-3xl opacity-10"
          style={{ background: "radial-gradient(circle, hsl(38 55% 52% / 0.3), transparent 70%)" }}
        />
        <div className="absolute inset-0 bg-radial-vignette opacity-70" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <Reveal>
          <div className="section-label mb-3">O diagnóstico</div>
          <h2 className="font-serif text-3xl sm:text-5xl text-foreground mb-4 max-w-3xl leading-[1.05]">
            O problema não é{" "}
            <em className="text-primary italic">falta de ferramenta.</em>
          </h2>
          <p className="text-[15px] text-muted-foreground max-w-2xl leading-relaxed mb-10">
            É que a ferramenta certa foi comprada para o problema errado. E agora você tem mais sistema, mais custo e menos clareza do que antes.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-px bg-border rounded-sm overflow-hidden glass">
          <Reveal direction="right" as="div" className="p-8 bg-card/60">
            <h3 className="section-label mb-5 text-destructive/70">Como está hoje</h3>
            <StaggerGroup stagger={0.07} className="space-y-3">
              {bad.map((t) => (
                <motion.li
                  key={t}
                  variants={fadeUp}
                  className="flex gap-3 text-[15px] text-muted-foreground leading-relaxed list-none"
                >
                  <span className="text-muted-foreground/50 mt-0.5">x</span>
                  <span>{t}</span>
                </motion.li>
              ))}
            </StaggerGroup>
          </Reveal>

          <Reveal direction="left" as="div" className="p-8 bg-card/40">
            <h3 className="section-label mb-5 text-primary">Como fica depois</h3>
            <StaggerGroup stagger={0.07} delayChildren={0.2} className="space-y-3">
              {good.map((t) => (
                <motion.li
                  key={t}
                  variants={fadeUp}
                  className="flex gap-3 text-[15px] text-foreground/85 leading-relaxed list-none"
                >
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 300, damping: 14 }}
                    className="text-primary mt-0.5"
                  >
                    {">"}
                  </motion.span>
                  <span>{t}</span>
                </motion.li>
              ))}
            </StaggerGroup>
          </Reveal>
        </div>
      </div>
    </section>
  );
};