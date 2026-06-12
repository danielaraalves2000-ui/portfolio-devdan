import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Reveal } from "@/components/motion/Reveal";
import { EASE } from "@/lib/animations/easings";
import { CircularGallery } from "@/components/ui/circular-gallery";

const portas = [
  {
    tag: "Atendimento & Vendas",
    nome: "Agente de Atendimento",
    descricao: "Agentes que qualificam leads, respondem objeções e agendam reuniões via WhatsApp, Instagram e site — sem SDR humano na primeira triagem.",
    result: "24/7 sem SDR · 80% menos custo de triagem",
    href: "#",
    internal: false,
    metrics: [
      { value: "80%", label: "menos custo triagem" },
      { value: "45%", label: "mais conversão" },
      { value: "24/7", label: "atendimento ativo" },
      { value: "70%", label: "CPL reduzido" },
    ],
    features: ["WhatsApp Business API oficial", "RAG sobre base de conhecimento", "Scoring automático de leads", "Handoff suave para humano"],
  },
  {
    tag: "Conteúdo & Presença Digital",
    nome: "Social Mídia Inteligente",
    descricao: "Sistema de IA que produz, agenda e distribui conteúdo nas redes sociais — com estratégia, consistência e escala. Presença digital que opera sem você.",
    result: "Conteúdo no automático · presença 24/7 · sem agência",
    href: "#",
    internal: false,
    metrics: [
      { value: "auto", label: "produção de conteúdo" },
      { value: "24/7", label: "presença digital" },
      { value: "0", label: "trabalho manual" },
      { value: "∞", label: "escala de publicações" },
    ],
    features: ["Criação de posts com IA", "Agendamento automático", "Estratégia de conteúdo por nicho", "Relatório de performance"],
  },
  {
    tag: "A empresa do André Tomaz",
    nome: "ATOMS",
    descricao:
      "IA-first não é posicionamento. É como a ATOMS foi construída desde o primeiro dia. André fundou e opera a empresa aplicando os mesmos sistemas nas próprias operações antes de entregar para qualquer cliente.",
    result: "Fundada e operada por André Tomaz · IA no centro de tudo",
    href: "/solucoes",
    internal: true,
    metrics: [
      { value: "IA", label: "first — sempre" },
      { value: "0", label: "processo manual" },
      { value: "24/7", label: "operação autônoma" },
      { value: "∞", label: "escala possível" },
    ],
    features: [
      "Fundada e operada por André Tomaz",
      "IA no centro — não como feature, como estrutura",
      "Testado nas próprias empresas primeiro",
      "Do atendimento à cobrança sem humano no meio",
    ],
  },
  {
    tag: "Produção Visual & Comunidade",
    nome: "A Comunidade Estética",
    descricao:
      "Tudo que uma clínica de estética precisa para parar de competir por preço e começar a ser escolhida — marca, presença e tecnologia operando juntos.",
    result: "Marca forte · presença constante · agenda cheia",
    href: "#",
    internal: false,
    metrics: [
      { value: "1", label: "ecossistema único" },
      { value: "IA", label: "por trás da marca" },
      { value: "auto", label: "produção de conteúdo" },
      { value: "24/7", label: "presença digital" },
    ],
    features: ["Brand Guide que tira você da guerra de preço", "Conteúdo que atrai antes de vender", "Agente de IA no WhatsApp que agenda e retém", "IA + gestão que transforma atenção em agenda cheia"],
  },
  {
    tag: "Moda & IA",
    nome: "EstúdioLooks",
    descricao:
      "A tese em formato de produto. Produção visual com IA para marcas de moda — imagens de campanha sem a logística de um ensaio tradicional, num produto que escala sozinho.",
    result: "Imagens de campanha com IA · sem ensaio · escala infinita",
    href: "#",
    internal: false,
    metrics: [
      { value: "80%", label: "economia em produção" },
      { value: "∞", label: "escala visual" },
      { value: "IA", label: "produção de imagem" },
      { value: "auto", label: "geração de campanha" },
    ],
    features: ["Imagens de campanha com IA", "Sem logística de ensaio", "Produto que escala sozinho", "Visual de marca consistente"],
  },
  {
    tag: "Finanças & IA",
    nome: "Copiloto Finance",
    descricao:
      "O sistema financeiro que pensa com você. Copiloto Finance é um command center que consolida receitas, despesas e projeções — com IA que interpreta os números e aponta o próximo movimento antes que o problema apareça.",
    result: "Command center financeiro · IA aponta o próximo movimento",
    href: "https://copiloto.andretomaz.com",
    internal: false,
    metrics: [
      { value: "RT", label: "receitas e despesas" },
      { value: "auto", label: "projeções" },
      { value: "0", label: "surpresas financeiras" },
      { value: "IA", label: "próximo movimento" },
    ],
    features: ["Consolidação de receitas e despesas", "Projeções automáticas com IA", "Alertas antes do problema aparecer", "Command center financeiro"],
  },
];

const galleryItems = portas.map((p) => ({
  label: p.nome,
  sector: p.tag,
  result: p.result,
  photo: { url: "", text: "" },
  metrics: p.metrics,
  features: p.features,
}));

export const Ecossistema = () => {
  const navigate = useNavigate();

  const handleClick = (i: number) => {
    const p = portas[i];
    if (p.internal) {
      navigate(p.href);
    } else if (p.href !== "#") {
      window.open(p.href, "_blank", "noopener");
    }
  };

  return (
    <section id="ecossistema" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <Reveal>
          <p className="text-[11px] tracking-[0.22em] uppercase font-medium text-primary/70 mb-5">
            O ecossistema
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <h2 className="font-serif text-3xl sm:text-[42px] text-foreground leading-[1.1] tracking-[-0.02em] max-w-md">
              O que eu construo.{" "}
              <em className="text-primary italic">O que eu opero.</em>
            </h2>
            <p className="text-[14px] text-muted-foreground/60 font-light max-w-xs sm:text-right leading-relaxed">
              Arraste para explorar — serviços, empresas e produtos rodando de verdade.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Carrossel circular */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: EASE.expoOut }}
        className="relative w-full"
        style={{ height: "480px" }}
      >
        <CircularGallery
          items={galleryItems}
          radius={420}
          autoRotateSpeed={0.05}
          onItemClick={handleClick}
        />
        <div className="absolute inset-y-0 left-0 w-16 pointer-events-none"
          style={{ background: "linear-gradient(to right, hsl(var(--background)), transparent)" }} />
        <div className="absolute inset-y-0 right-0 w-16 pointer-events-none"
          style={{ background: "linear-gradient(to left, hsl(var(--background)), transparent)" }} />
        <div className="absolute bottom-0 inset-x-0 h-16 pointer-events-none"
          style={{ background: "linear-gradient(to top, hsl(var(--background)), transparent)" }} />
      </motion.div>
    </section>
  );
};
