import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Tese } from "@/components/Tese";
import { Prova } from "@/components/Prova";
import { Ecossistema } from "@/components/Ecossistema";
import { BastidorContato } from "@/components/BastidorContato";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Grid lines */}
      <div className="absolute inset-0 pointer-events-none z-0 flex justify-between px-[6vw] opacity-35">
        <div className="w-px h-full bg-primary/5" />
        <div className="w-px h-full bg-primary/5 hidden sm:block" />
        <div className="w-px h-full bg-primary/5 hidden md:block" />
        <div className="w-px h-full bg-primary/5" />
      </div>

      <div className="relative z-10">
        <Header />

        {/* 1 — Hero */}
        <Hero />

        <div className="hairline" />

        {/* 2 — A tese */}
        <Tese />

        <div className="hairline" />

        {/* 3 — A prova */}
        <Prova />

        <div className="hairline" />

        {/* 4 — O ecossistema */}
        <Ecossistema />

        <div className="hairline" />

        {/* 5 — Bastidor + Contato */}
        <BastidorContato />

        <Footer />
      </div>
    </div>
  );
};

export default Index;
