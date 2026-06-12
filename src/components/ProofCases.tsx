import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { fadeUp } from "@/lib/animations/variants";

const cases = [
  { name: "A Comunidade Estética", category: "Estética & Beleza", built: "Agente 24h eliminou fila de resposta manual — agendamentos no automático, sem equipe" },
  { name: "Barbearia", category: "Barbearia / Grooming", built: "Follow-up automático reduziu no-shows e aumentou retenção sem nenhuma contratação" },
  { name: "EstudioLooks", category: "Estética & Beleza", built: "Leads qualificados chegando sem esforço do time — captação e retenção via IA" },
  { name: "Estética In", category: "Estética & Beleza", built: "Cobrança automatizada recuperou inadimplentes sem constrangimento e sem equipe" },
  { name: "Social Mídia Inteligente", category: "Marketing & Conteúdo", built: "Agente cria e distribui conteúdo — time focou em estratégia, não execução" },
  { name: "Copiloto Financeiro", category: "Finanças & Gestão", built: "Visibilidade financeira em tempo real com alertas automáticos — decisões mais rápidas" },
  { name: "Tráfego Pago Inteligente", category: "Performance & Growth", built: "Agente de análise otimiza campanhas continuamente — menos desperdício, mais conversão" },
  { name: "SaaS sob Medida", category: "Tecnologia & SaaS", built: "Plataforma com IA embarcada entregue ao cliente final — produto diferenciado no mercado" },
];

export const ProofCases = () => {
  return (
    <section id="cases" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vw] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(38 55% 52% / 0.05), transparent 70%)" }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <Reveal>
          <div className="section-label mb-3">Prova</div>
          <h2 className="font-serif text-3xl sm:text-5xl text-foreground mb-4 max-w-3xl leading-[1.05] font-light">
            Não acredite na gente.{" "}
            <em className="text-primary italic">Olhe os números.</em>
          </h2>
          <p className="text-[15px] text-muted-foreground max-w-xl leading-relaxed mb-12">
            Cada projeto começou com uma conversa como a que você pode ter agora. Os resultados abaixo são reais — números completos adicionados conforme liberados pelos clientes.
          </p>
        </Reveal>

        <StaggerGroup stagger={0.07} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-sm overflow-hidden">
          {cases.map((c) => (
            <motion.div
              key={c.name}
              variants={fadeUp}
              className="bg-card/60 p-6 relative group overflow-hidden"
            >
              <span className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-700 ease-out bg-gradient-to-r from-primary/80 to-transparent" />
              <div
                className="inline-block text-[9px] tracking-[0.18em] uppercase font-medium text-primary/70 mb-3 px-2 py-0.5"
                style={{ border: "1px solid hsl(38 33% 70% / 0.2)", borderRadius: "2px", background: "hsl(38 33% 70% / 0.05)" }}
              >
                {c.category}
              </div>
              <h3 className="text-[15px] font-medium text-foreground/90 mb-2 leading-snug">{c.name}</h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">{c.built}</p>
            </motion.div>
          ))}
        </StaggerGroup>

        {/* Testimonials — preencher com dados reais */}
        <Reveal delay={0.2}>
          <div className="mt-16 pt-8 border-t border-border">
            <div className="section-label mb-6">O que os clientes dizem</div>
            <div className="grid md:grid-cols-3 gap-px bg-border rounded-sm overflow-hidden glass">
              {[
                { quote: "Depoimento real a adicionar.", name: "Nome do Cliente", role: "Cargo · Empresa" },
                { quote: "Depoimento real a adicionar.", name: "Nome do Cliente", role: "Cargo · Empresa" },
                { quote: "Depoimento real a adicionar.", name: "Nome do Cliente", role: "Cargo · Empresa" },
              ].map((t, i) => (
                <div key={i} className="bg-card/60 p-6">
                  <p className="text-[14px] text-muted-foreground leading-relaxed mb-4 italic">"{t.quote}"</p>
                  <div className="text-[13px] font-medium text-foreground/80">{t.name}</div>
                  <div className="text-[11px] tracking-widest uppercase text-muted-foreground/50 mt-0.5">{t.role}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
