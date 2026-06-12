import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { scrollToId } from "@/lib/animations/scroll";
import { EASE } from "@/lib/animations/easings";

const LINES = [
  "Sua concorrência vai fechar mais negócios enquanto você ainda responde lead no braço.",
  "Seu time vai continuar fazendo o que um agente faria em 30 segundos.",
  "Você vai continuar dentro da operação, sem conseguir ver o negócio de fora.",
];

export const FinalCTA = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section
      ref={ref}
      className="relative py-32 overflow-hidden"
      style={{ background: "hsl(var(--background))" }}
    >
      {/* Glow central intenso */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 100%, hsl(38 55% 52% / 0.13) 0%, transparent 70%)",
        }}
      />
      {/* Linha horizontal dourada */}
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, hsl(38 33% 70% / 0.5) 30%, hsl(42 55% 62% / 0.7) 50%, hsl(38 33% 70% / 0.5) 70%, transparent)",
          filter: "blur(1px)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">

          {/* Frases de tensão */}
          <div className="mb-10 space-y-2">
            {LINES.map((line, i) => (
              <motion.p
                key={i}
                className="text-[14px] leading-relaxed"
                style={{ color: "rgba(240,237,232,0.35)" }}
                initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12, ease: EASE.expoOut }}
              >
                — {line}
              </motion.p>
            ))}
          </div>

          {/* Headline */}
          <motion.h2
            className="font-serif font-light leading-[1.06] tracking-tight mb-6"
            style={{ fontSize: "clamp(36px, 5vw, 72px)", color: "rgba(240,237,232,0.92)" }}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE.expoOut }}
          >
            Ou você muda o jogo{" "}
            <em className="text-primary italic">agora.</em>
          </motion.h2>

          <motion.p
            className="text-[15px] text-muted-foreground leading-relaxed mb-10 max-w-lg mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.55, ease: EASE.expoOut }}
          >
            Diagnóstico gratuito. Sem compromisso. Um especialista ATom's entra em contato via WhatsApp em até 4 horas úteis — com perguntas certeiras sobre onde está o gargalo da sua operação.
          </motion.p>

          <motion.button
            onClick={() => scrollToId("contato")}
            className="inline-flex items-center gap-3 text-primary-foreground font-medium tracking-wide rounded-sm transition-all duration-300"
            style={{
              background: "hsl(var(--primary))",
              padding: "18px 44px",
              fontSize: "14px",
              letterSpacing: "0.06em",
              boxShadow: "0 0 60px hsl(38 33% 70% / 0.35), 0 8px 32px rgba(0,0,0,0.5)",
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.7, ease: EASE.expoOut }}
            whileHover={{ opacity: 0.9, y: -2, boxShadow: "0 0 80px hsl(38 33% 70% / 0.45), 0 12px 40px rgba(0,0,0,0.5)" }}
            whileTap={{ scale: 0.98 }}
          >
            Quero meu diagnóstico gratuito
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          {/* Social proof linha */}
          <motion.div
            className="flex items-center justify-center gap-6 mt-10"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            {[
              { v: "24h", l: "operação sem parar" },
              { v: "≤ 4h", l: "resposta garantida" },
              { v: "60 dias", l: "suporte pós go-live" },
            ].map(({ v, l }, i) => (
              <div key={i} className="text-center">
                <div className="font-serif text-xl text-primary leading-none mb-1">{v}</div>
                <div className="text-[9px] uppercase tracking-widest text-muted-foreground/40">{l}</div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};
