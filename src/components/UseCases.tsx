import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { fadeUp } from "@/lib/animations/variants";
import { CircularGallery } from "@/components/ui/circular-gallery";

type Section = { title: string; items: string[] };

type ClientCase = {
  sector: string;
  tag: string;
  name: string;
  desc: string;
  sections: Section[];
  result: string;
  photo: string;
};

type Platform = {
  brand: string;
  tagline: string;
  desc: string;
  agents: string[];
  signature: string;
};

export const UseCases = () => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const galleryItems = [
    {
      label: "IA Conversacional — Chat",
      sector: "Atendimento & Vendas",
      result: "24/7 sem SDR · 80% menos custo de triagem",
      photo: { url: "", text: "" },
      metrics: [
        { value: "80%", label: "menos custo triagem" },
        { value: "45%", label: "mais conversão" },
        { value: "24/7", label: "atendimento ativo" },
        { value: "70%", label: "CPL reduzido" },
      ],
      features: ["WhatsApp Business API oficial", "RAG sobre base de conhecimento", "Scoring automático de leads", "Handoff suave para humano"],
    },
    {
      label: "IA Conversacional — Voz",
      sector: "Call Center & Follow-up",
      result: "80% menor custo · escala infinita",
      photo: { url: "", text: "" },
      metrics: [
        { value: "80%", label: "menor custo" },
        { value: "70%", label: "menos no-show" },
        { value: "35%+", label: "mais conversão" },
        { value: "∞", label: "ligações simultâneas" },
      ],
      features: ["Voz neural ultra-realista", "Agendamento durante a ligação", "Transcrição em tempo real", "Relatório por chamada"],
    },
    {
      label: "ATOMS",
      sector: "Engenharia",
      result: "Sistemas que fazem o trabalho repetitivo desaparecer",
      photo: { url: "", text: "" },
      metrics: [
        { value: "24/7", label: "operação autônoma" },
        { value: "0", label: "contratações extras" },
        { value: "auto", label: "atendimento" },
        { value: "RT", label: "cobrança" },
      ],
      features: ["Atendimento automatizado", "Agendamento inteligente", "Cobrança sem intervenção", "Sistemas que escalam sozinhos"],
    },
    {
      label: "A Comunidade Estética",
      sector: "Produção Visual & Comunidade",
      result: "Infraestrutura audiovisual para o setor de estética",
      photo: { url: "", text: "" },
      metrics: [
        { value: "1", label: "ecossistema único" },
        { value: "IA", label: "por trás da marca" },
        { value: "auto", label: "produção de conteúdo" },
        { value: "24/7", label: "presença digital" },
      ],
      features: ["Brand Guide que tira você da guerra de preço", "Conteúdo que atrai antes de vender", "Agente de IA no WhatsApp que agenda e retém", "IA + gestão que transforma atenção em agenda cheia"],
    },
    {
      label: "EstúdioLooks",
      sector: "Moda & IA",
      result: "Imagens de campanha sem logística de ensaio",
      photo: { url: "", text: "" },
      metrics: [
        { value: "0", label: "ensaio presencial" },
        { value: "∞", label: "escala visual" },
        { value: "IA", label: "produção de imagem" },
        { value: "auto", label: "geração de campanha" },
      ],
      features: ["O estúdio vira sistema", "A marca vira padrão", "A produção vira automática", "A escala vira infinita"],
    },
    {
      label: "Copiloto Finance",
      sector: "Finanças & IA",
      result: "Command center financeiro com IA · decisão antes do problema",
      photo: { url: "", text: "" },
      metrics: [
        { value: "RT", label: "receitas e despesas" },
        { value: "auto", label: "projeções" },
        { value: "0", label: "surpresas financeiras" },
        { value: "IA", label: "próximo movimento" },
      ],
      features: ["Consolidação de receitas e despesas", "Projeções automáticas com IA", "Alertas antes do problema aparecer", "Command center financeiro"],
    },
  ];

  const cases: ClientCase[] = [
    {
      sector: "Atendimento & Vendas",
      tag: "IA Conversacional — Chat",
      name: "IA Conversacional — Chat",
      photo: "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=900&auto=format&fit=crop&q=80",
      desc: "Agentes que qualificam leads, respondem objeções e agendam reuniões via WhatsApp, Instagram e site — sem SDR humano na primeira triagem. O cliente digita, o sistema entende e age.",
      sections: [
        { title: "O que é entregue", items: ["Agente WhatsApp Business com API oficial", "Base de conhecimento com RAG — entende o contexto do negócio", "Qualificação automática com scoring de leads", "Handoff suave para humano quando necessário", "Integração com Google Calendar e CRM"] },
        { title: "Como funciona", items: ["Lead manda mensagem em qualquer canal", "Agente qualifica por perfil e urgência", "Agenda reunião ou envia proposta direto", "Dados caem no CRM sem intervenção humana"] },
        { title: "Resultados esperados", items: ["80% de redução no tempo de triagem", "Resposta em segundos — mesmo fora do horário comercial", "Conversão 45% maior vs formulário tradicional", "Custo por lead reduzido em até 70%"] },
      ],
      result: "24/7 sem SDR · Resposta em segundos · 80% menos custo de triagem",
    },
    {
      sector: "Call Center & Follow-up",
      tag: "IA Conversacional — Voz",
      name: "IA Conversacional — Voz",
      photo: "https://images.unsplash.com/photo-1598520106830-8c45c2035460?w=900&auto=format&fit=crop&q=80",
      desc: "Agentes de voz que confirmam agendamentos, fazem follow-up de propostas e cobram inadimplentes — custo de call center por fração do preço. Voz neural realista, conversa bidirecional.",
      sections: [
        { title: "O que é entregue", items: ["Voz neural ultra-realista com prosódia natural", "Conversas bidirecionais com compreensão de contexto", "Transcrição e análise de chamadas em tempo real", "Agendamento direto durante a ligação", "Relatório detalhado por chamada"] },
        { title: "Como funciona", items: ["Agente liga no horário configurado", "Confirma, renegocia ou escalona conforme resposta", "Transcrição e sentimento registrados no CRM", "Fallback para humano em casos complexos"] },
        { title: "Resultados esperados", items: ["80% menor custo vs call center humano", "Escala infinita de ligações simultâneas", "Taxa de no-show reduzida em até 70%", "Follow-up 100% consistente — sem esquecimento"] },
      ],
      result: "80% menor custo · Escala infinita · 70% menos no-show",
    },
    {
      sector: "Deploy & Integração",
      tag: "Automação de Processos",
      name: "Automação de Processos",
      photo: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=900&auto=format&fit=crop&q=80",
      desc: "Webhooks, microserviços e integrações que fazem os sistemas conversarem sem intervenção humana. O Dev-Agent monitora, corrige e faz deploy autonomamente.",
      sections: [
        { title: "O que é entregue", items: ["Criação de webhooks e integrações customizadas", "Monitoramento de infraestrutura em tempo real", "Correções autônomas em scripts de integração", "Deploy automático com rollback seguro", "Alertas de erro antes de afetar o usuário final"] },
        { title: "Como funciona", items: ["Agente monitora APIs e webhooks continuamente", "Erro detectado é diagnosticado e corrigido sem humano", "Deploy validado em staging antes de ir pra produção", "Relatório de incidentes gerado automaticamente"] },
        { title: "Resultados esperados", items: ["Zero downtime por erro humano", "Integrações que se auto-corrigem", "Time técnico foca em produto, não em apagar fogo", "SLA garantido por 60 dias pós go-live"] },
      ],
      result: "Zero downtime · Auto-correção · SLA 60 dias pós go-live",
    },
    {
      sector: "Engenharia",
      tag: "ATOMS · Sistemas Inteligentes",
      name: "ATOMS",
      photo: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&auto=format&fit=crop&q=80",
      desc: "A empresa que constrói o que eu defendo. A ATOMS projeta e opera sistemas que fazem o trabalho repetitivo desaparecer — atendimento, agendamento, cobrança — sem precisar contratar mais ninguém pra isso.",
      sections: [
        { title: "O que a ATOMS faz", items: ["Atendimento automatizado via WhatsApp e chat", "Agendamento inteligente sem intervenção humana", "Cobrança de inadimplentes no automático", "ERP integrado com os agentes de IA", "Deploy e monitoramento de infraestrutura"] },
        { title: "Para quem é", items: ["PMEs que querem operar como empresa de tecnologia", "Negócios que não querem contratar mais pra crescer", "Fundadores que querem o controle sem estar no meio", "Empresas prontas para IA operacional de verdade"] },
        { title: "O resultado", items: ["Operação 24h sem time inflado", "Atendimento, venda e cobrança no automático", "Gestor supervisiona — IA executa", "Escalável sem aumentar headcount"] },
      ],
      result: "Sistemas que pensam, atendem, vendem e cuidam do caixa",
    },
    {
      sector: "Produção Visual & Comunidade",
      tag: "A Comunidade Estética",
      name: "A Comunidade Estética",
      photo: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&auto=format&fit=crop&q=80",
      desc: "Tudo que uma clínica de estética precisa para parar de competir por preço e começar a ser escolhida — marca, presença e tecnologia operando juntos.",
      sections: [
        { title: "02 — MARCA · Posicionamento", items: ["O Brand Guide e a arquitetura que tiram sua clínica da guerra de preço", "Pesquisa e posicionamento estratégico", "Kit de marca completo — do logo à linguagem", "Identidade que o cliente lembra e volta"] },
        { title: "03 — SOCIAL · Presença", items: ["Conteúdo e gestão que mantêm sua marca viva todos os dias", "Gestão de Instagram com linha editorial estratégica", "Presença que atrai antes de vender", "Sua clínica aparece quando o cliente está decidindo"] },
        { title: "04 — TECNOLOGIA · IA + Gestão", items: ["A camada ATOMS que transforma atenção em agenda cheia", "Agente de IA no WhatsApp — atende, qualifica e agenda", "Sistema anti–no-show que recupera automaticamente", "Gestão integrada à operação da clínica"] },
      ],
      result: "Marca forte · presença constante · agenda cheia",
    },
    {
      sector: "Moda & IA",
      tag: "EstúdioLooks",
      name: "EstúdioLooks",
      photo: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&auto=format&fit=crop&q=80",
      desc: "A tese em formato de produto. Produção visual com IA para marcas de moda — imagens de campanha sem a logística de um ensaio tradicional, num produto que escala sozinho.",
      sections: [
        { title: "O que é", items: ["Produção de imagens de campanha com IA", "Visual de marca consistente e escalável", "Sem ensaio presencial — sem logística", "Produto que se auto-escala por demanda", "Entrega rápida e sob medida para a marca"] },
        { title: "Para quem é", items: ["Marcas de moda que precisam de volume de conteúdo", "Lojas que não têm budget para ensaios frequentes", "Times de marketing que precisam de agilidade", "Marcas que querem identidade visual forte e consistente"] },
        { title: "O resultado", items: ["Campanha produzida sem data de ensaio", "Custo por imagem drasticamente reduzido", "Visual de marca coeso em todos os canais", "Escala sem aumentar equipe criativa"] },
      ],
      result: "Imagens de campanha com IA · sem ensaio · escala infinita",
    },
    {
      sector: "Finanças & IA",
      tag: "Copiloto Finance · Command Center",
      name: "Copiloto Finance",
      photo: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&auto=format&fit=crop&q=80",
      desc: "O sistema financeiro que pensa com você. Copiloto Finance é um command center que consolida receitas, despesas e projeções — com IA que interpreta os números e aponta o próximo movimento antes que o problema apareça.",
      sections: [
        { title: "O que é entregue", items: ["Command center com visão unificada do financeiro", "Consolidação automática de receitas e despesas", "Projeções de caixa com inteligência artificial", "Alertas antes do problema virar crise", "IA que interpreta os números e sugere ação"] },
        { title: "Como funciona", items: ["Conecta com as fontes de dados financeiros existentes", "IA analisa padrões e detecta anomalias em tempo real", "Projeções geradas automaticamente com base no histórico", "Alertas chegam no WhatsApp antes do problema aparecer"] },
        { title: "O resultado", items: ["Zero surpresas financeiras", "Decisão baseada em dados, não em intuição", "Gestor vê o próximo movimento antes de precisar reagir", "Controle financeiro sem planilha manual"] },
      ],
      result: "Command center financeiro · IA aponta o próximo movimento",
    },
  ];

  const selected = selectedIdx !== null ? cases[selectedIdx] : null;

  return (
    <section id="casos" className="py-40">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="section-label mb-3">O que eu entrego</div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-foreground leading-[1.05] mb-4 max-w-3xl">
            Soluções <em className="text-primary italic">por vertical.</em>
          </h2>
          <p className="text-[15px] text-muted-foreground max-w-xl leading-relaxed mb-12">
            Não é portfólio com mockup. São arquiteturas que rodam todo dia, atendendo gente de verdade.
            <br />
            <span className="text-primary/60 text-[13px]">Clique em um card para ver os detalhes.</span>
          </p>
        </Reveal>

        {/* Galeria circular */}
        <div className="relative w-full" style={{ height: '520px' }}>
          <CircularGallery
            items={galleryItems}
            radius={480}
            autoRotateSpeed={0.08}
            onItemClick={(i) => setSelectedIdx(i)}
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        </div>

        <Reveal delay={0.2}>
          <p className="text-[13px] text-muted-foreground/50 text-center mt-16 max-w-xl mx-auto leading-relaxed">
            Outros sistemas em operação não podem ser divulgados por confidencialidade.
            Se quiser, eu mostro a arquitetura na call.
          </p>
        </Reveal>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <>
            {/* Backdrop + centering container */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedIdx(null)}
            >
            {/* Panel — stopPropagation evita fechar ao clicar dentro */}
            <motion.div
              key="panel"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[760px] max-h-[90vh] overflow-y-auto rounded-sm bg-card border border-primary/20 shadow-[0_0_60px_rgba(0,0,0,0.8)]"
            >
              {/* Hero image */}
              <div className="relative overflow-hidden rounded-t-sm" style={{ height: '220px' }}>
                <motion.img
                  src={selected.photo}
                  alt={selected.name}
                  className="absolute left-0 w-full object-cover"
                  style={{ height: '160%' }}
                  animate={{ top: ['-60%', '0%', '-60%'] }}
                  transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                <button
                  onClick={() => setSelectedIdx(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-sm bg-background/70 backdrop-blur-sm border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between mb-4 flex-wrap gap-2">
                  <span className="section-label">{selected.sector}</span>
                  <span className="text-[10px] uppercase tracking-wider border border-border px-2 py-1 rounded-sm text-muted-foreground">{selected.tag}</span>
                </div>
                <h3 className="font-serif text-3xl text-foreground mb-3 leading-tight">{selected.name}</h3>
                <p className="text-[15px] text-muted-foreground leading-relaxed mb-6">{selected.desc}</p>

                {selected.sections.map((s, idx) => (
                  <div key={s.title} className={`pt-5 border-t border-border/50 ${idx > 0 ? "mt-4" : ""}`}>
                    <div className="section-label mb-3">{s.title}</div>
                    <ul className="space-y-2.5">
                      {s.items.map((a) => {
                        const [name, ...rest] = a.split(" — ");
                        return (
                          <li key={a} className="flex gap-3 text-[13px] leading-relaxed">
                            <span className="text-primary mt-1 shrink-0 text-[10px]">◆</span>
                            <span>
                              <span className="text-foreground/90 font-medium">{name}</span>
                              {rest.length > 0 && <span className="text-muted-foreground"> — {rest.join(" — ")}</span>}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}

                <div className="mt-6 pt-5 border-t border-border/40 text-xs text-primary tracking-wider uppercase">
                  → {selected.result}
                </div>
              </div>
            </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};
