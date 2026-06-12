import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";

const integrations = [
  { name: "WhatsApp Cloud", logo: "/logos/whatsapp.svg",      bg: "#25D366" },
  { name: "Supabase",       logo: "/logos/supabase.svg",      bg: "#1C1C1C" },
  { name: "n8n",            logo: "/logos/n8n.svg",           bg: "#1A1A1A" },
  { name: "Stripe",         logo: "/logos/stripe.svg",        bg: "#0A0A14" },
  { name: "Mercado Pago",   logo: "/logos/mercadopago.svg",   bg: "#1A1A1A" },
  { name: "Google Calendar",logo: "/logos/googlecalendar.svg",bg: "#1A1A1A" },
  { name: "OpenAI",         logo: "/logos/openai.svg",        bg: "#FFFFFF" },
  { name: "Claude AI",      logo: "/logos/anthropic.svg",     bg: "#1A1005" },
  { name: "Easypanel",      logo: "/logos/easypanel.svg",     bg: "#0F172A" },
  { name: "Twilio",         logo: "/logos/twilio.svg",        bg: "#1A0305" },
  { name: "Gmail API",      logo: "/logos/gmail.svg",         bg: "#1A0A09" },
  { name: "Google Sheets",  logo: "/logos/googlesheets.svg",  bg: "#0A1A0D" },
  { name: "Notion",         logo: "/logos/notion.svg",        bg: "#191919" },
  { name: "HubSpot",        logo: "/logos/hubspot.svg",       bg: "#1A0B06" },
  { name: "Zapier",         logo: "/logos/zapier.svg",        bg: "#1A0900" },
];

const row1 = [...integrations, ...integrations];
const row2 = [
  ...integrations.slice(7),
  ...integrations.slice(0, 7),
  ...integrations.slice(7),
  ...integrations.slice(0, 7),
];

const IntegrationChip = ({ name, logo, bg }: { name: string; logo: string; bg: string }) => (
  <div
    className="flex items-center gap-2.5 px-4 py-2.5 shrink-0 rounded-sm"
    style={{
      background: "rgba(17,17,17,0.85)",
      border: "1px solid rgba(200,169,110,0.14)",
    }}
  >
    <div
      className="w-5 h-5 rounded-[3px] flex items-center justify-center shrink-0 overflow-hidden"
      style={{ background: bg }}
    >
      <img
        src={logo}
        alt={name}
        className="w-3.5 h-3.5 object-contain"
        loading="lazy"
        draggable={false}
      />
    </div>
    <span
      className="text-[12px] font-medium whitespace-nowrap"
      style={{ color: "rgba(240,237,232,0.65)", letterSpacing: "0.02em" }}
    >
      {name}
    </span>
  </div>
);

export const TechStack = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Fade edges */}
      <div
        className="absolute inset-y-0 left-0 w-32 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, hsl(var(--background)), transparent)" }}
      />
      <div
        className="absolute inset-y-0 right-0 w-32 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, hsl(var(--background)), transparent)" }}
      />

      <div className="container mx-auto px-6 mb-10 relative z-10">
        <Reveal>
          <div className="flex items-center gap-4">
            <div className="section-label">Integrações nativas</div>
            <div
              className="flex-1 h-px"
              style={{ background: "linear-gradient(to right, rgba(200,169,110,0.2), transparent)" }}
            />
            <span className="text-[11px] text-muted-foreground/40 tracking-widest uppercase">plug & play</span>
          </div>
        </Reveal>
      </div>

      {/* Row 1 — esquerda para direita */}
      <div className="mb-3 overflow-hidden">
        <motion.div
          className="flex gap-3"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        >
          {row1.map((item, i) => (
            <IntegrationChip key={`r1-${i}`} {...item} />
          ))}
        </motion.div>
      </div>

      {/* Row 2 — direita para esquerda (offset) */}
      <div className="overflow-hidden">
        <motion.div
          className="flex gap-3"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 38, ease: "linear", repeat: Infinity }}
        >
          {row2.map((item, i) => (
            <IntegrationChip key={`r2-${i}`} {...item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
