import { Reveal } from "@/components/motion/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const objections = [
  {
    q: "Já tentamos ferramenta de IA antes e não funcionou.",
    a: "A maioria das implementações falha porque começam pela ferramenta, não pelo problema. A ATom's faz diagnóstico do gargalo real antes de propor qualquer stack. Se não tiver ROI claro, dizemos antes de cobrar.",
  },
  {
    q: "Não temos equipe técnica para gerir isso depois.",
    a: "Não precisa ter. Entregamos o sistema em produção e treinamos seu time para operar com autonomia. Os primeiros 60 dias de suporte estão inclusos — e o sistema é feito para ser gerido por quem entende de negócio, não de código.",
  },
  {
    q: "O investimento é alto para uma empresa do nosso porte?",
    a: "O diagnóstico é gratuito e sem compromisso. A proposta só chega depois que mapeamos onde está o gargalo e o que o ROI real pode ser. Projetos começam pelo que gera resultado imediato — não precisamos implantar tudo de uma vez.",
  },
  {
    q: "Quanto tempo leva para ver resultado?",
    a: "O primeiro fluxo crítico entra em produção entre 2 e 4 semanas. Resultado visível — menos retrabalho, mais leads atendidos, cobranças saindo no automático — aparece antes do fim da fase de construção.",
  },
];

export const Objections = () => {
  return (
    <section id="duvidas" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-16 items-start">

          <Reveal>
            <div className="section-label mb-4">Dúvidas frequentes</div>
            <h2 className="font-serif text-3xl sm:text-5xl text-foreground leading-[1.08] max-w-sm">
              Antes de surgir,{" "}
              <em className="text-primary italic">a resposta já está aqui.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="divide-y divide-border">
              {objections.map((o, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-b-0 border-t-0"
                >
                  <AccordionTrigger className="text-[15px] font-medium text-foreground/90 hover:no-underline hover:text-primary transition-colors py-5 text-left">
                    {o.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[14px] text-muted-foreground leading-[1.75] pb-5">
                    {o.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>

        </div>
      </div>
    </section>
  );
};
