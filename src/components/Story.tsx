import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { fadeUp } from "@/lib/animations/variants";

const differentials = [
  { label: "Entrega", value: "Sistema rodando em produção — não apresentação de slides." },
  { label: "Abordagem", value: "Diagnóstico do problema real antes de propor qualquer stack." },
  { label: "Velocidade", value: "Primeiro resultado visível em até 2 semanas." },
  { label: "Propriedade", value: "Tudo no seu domínio, no seu banco. Você sempre tem o controle." },
];

export const Story = () => {
  return (
    <section id="sobre-nos" className="py-24 relative overflow-hidden">
      <div
        aria-hidden
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(38 55% 52% / 0.25), transparent 70%)" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          <Reveal>
            <div className="section-label mb-4">Por que a ATom's existe</div>
            <h2 className="font-serif text-3xl sm:text-5xl text-foreground leading-[1.08] mb-6 max-w-xl">
              A gente viu o padrão se{" "}
              <em className="text-primary italic">repetir muitas vezes.</em>
            </h2>
            <p className="text-[15px] text-muted-foreground leading-[1.75] mb-4 font-light">
              Empresa cresce. Operação não acompanha. Fundador contrata mais pessoas para resolver o que deveria ser processo. O problema continua — só fica mais caro.
            </p>
            <p className="text-[15px] text-muted-foreground leading-[1.75] mb-4 font-light">
              A ATom's nasceu para quebrar esse ciclo. Não com mais ferramenta — com arquitetura certa. Agentes que se conectam ao que você já usa, resolvem o que trava a operação e entregam resultado em semanas, não meses.
            </p>
            <p className="text-[15px] text-foreground/80 leading-[1.75] font-light">
              Enquanto a maioria vende IA como conceito, a gente entrega sistema rodando. Essa é a diferença.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="section-label mb-6">O que nos diferencia</div>
            <StaggerGroup stagger={0.08} className="divide-y divide-border">
              {differentials.map((d) => (
                <motion.div
                  key={d.label}
                  variants={fadeUp}
                  className="py-4 grid grid-cols-[100px_1fr] gap-4 items-start"
                >
                  <span className="text-[11px] tracking-[0.18em] uppercase font-medium text-primary/70 pt-0.5">
                    {d.label}
                  </span>
                  <span className="text-[14px] text-foreground/80 leading-relaxed">
                    {d.value}
                  </span>
                </motion.div>
              ))}
            </StaggerGroup>
          </Reveal>

        </div>
      </div>
    </section>
  );
};
