import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";

export const SocialProof = () => {
  const stats: { value: number; label: string; suffix?: string }[] = [
    { value: 70, label: "agendamentos por dia", suffix: "+" },
    { value: 24, label: "horas de atendimento", suffix: "h" },
    { value: 0, label: "contratações necessárias" },
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
            <Reveal>
              <div className="section-label mb-4">Diferencial</div>
              <h2 className="font-serif text-3xl sm:text-5xl text-foreground leading-tight mb-4">
                Enquanto você dorme, seu agente ATom's atende, agenda e qualifica —{" "}
                <em className="text-primary not-italic italic">em português, inglês ou espanhol, sem parar.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-[15px] text-muted-foreground leading-relaxed mb-4">
                70 agendamentos por dia, a qualquer hora, em qualquer idioma — sem contratar mais uma pessoa. Seu agente nunca deixa cliente sem resposta, nunca esquece um follow-up e nunca pede folga.
              </p>
              <p className="text-[15px] text-muted-foreground leading-relaxed">
                Isso não é automação de botão. É um agente com raciocínio integrado ao seu calendário, CRM e WhatsApp — operando sua captação enquanto você foca no que só você pode fazer.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-border">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="font-serif text-4xl text-primary mb-1">
                      <CountUp to={s.value} suffix={s.suffix} />
                    </div>
                    <div className="text-[11px] tracking-widest uppercase text-muted-foreground/70">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
      </div>
    </section>
  );
};
