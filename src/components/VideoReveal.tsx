import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { EASE } from "@/lib/animations/easings";

export const VideoReveal = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(sectionRef, { once: false, margin: "-20% 0px -20% 0px" });
  const [playing, setPlaying] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [duration, setDuration] = useState("0:00");

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const handleReveal = () => {
    setRevealed(true);
    videoRef.current?.play().catch(() => {});
    setPlaying(true);
  };

  const handleToggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play().catch(() => {}); setPlaying(true); }
    else { v.pause(); setPlaying(false); }
  };

  const handleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setProgress((v.currentTime / v.duration) * 100);
    setCurrentTime(fmt(v.currentTime));
  };

  const handleLoadedMetadata = () => {
    const v = videoRef.current;
    if (v) setDuration(fmt(v.duration));
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    v.currentTime = pct * v.duration;
  };

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden bg-background">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[30vw] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, hsl(38 55% 52% / 0.07) 0%, transparent 70%)", filter: "blur(80px)" }}
      />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE.expoOut }}
        >
          <p className="section-label mb-3">Veja na prática</p>
          <h2 className="font-serif text-3xl sm:text-5xl text-foreground font-light leading-[1.08] max-w-2xl mx-auto">
            Do diagnóstico ao sistema no ar —{" "}
            <em className="text-primary italic">tudo em menos de 6 semanas.</em>
          </h2>
        </motion.div>

        {/* Video wrapper */}
        <motion.div
          className="relative max-w-4xl mx-auto rounded-t-sm overflow-hidden"
          style={{
            border: playing ? "1px solid hsl(38 33% 70% / 0.45)" : "1px solid hsl(38 33% 70% / 0.18)",
            borderBottom: "none",
            boxShadow: playing
              ? "0 0 80px hsl(38 33% 70% / 0.15), 0 24px 80px rgba(0,0,0,0.6)"
              : "0 24px 80px rgba(0,0,0,0.5)",
            transition: "border-color 0.4s, box-shadow 0.4s",
            aspectRatio: "16/9",
            background: "#000",
          }}
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE.expoOut }}
        >
          <video
            ref={videoRef}
            className="w-full h-full object-cover cursor-pointer"
            loop
            playsInline
            preload="metadata"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setPlaying(false)}
            onClick={revealed ? handleToggle : handleReveal}
            src="/demo-atoms.mp4"
          />

          {/* Overlay de reveal */}
          {!revealed && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-20 cursor-pointer"
              style={{ background: "rgba(8,8,8,0.62)", backdropFilter: "blur(4px)" }}
              onClick={handleReveal}
            >
              <motion.div
                className="flex items-center justify-center w-20 h-20 rounded-full"
                style={{
                  background: "hsl(38 33% 70% / 0.12)",
                  border: "1px solid hsl(38 33% 70% / 0.4)",
                  backdropFilter: "blur(8px)",
                }}
                whileHover={{ scale: 1.08, backgroundColor: "hsl(38 33% 70% / 0.22)" }}
                whileTap={{ scale: 0.96 }}
              >
                <Play className="w-8 h-8 text-primary fill-primary ml-1" />
              </motion.div>
              <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-muted-foreground/55">
                Assistir demonstração
              </span>
            </div>
          )}
        </motion.div>

        {/* ── Controls bar ── */}
        <motion.div
          className="max-w-4xl mx-auto rounded-b-sm overflow-hidden"
          style={{
            background: "rgba(12,12,12,0.95)",
            border: "1px solid hsl(38 33% 70% / 0.18)",
            borderTop: "none",
          }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          {/* Seekbar */}
          <div
            className="h-1 bg-white/5 cursor-pointer group relative"
            onClick={handleSeek}
          >
            <div
              className="h-full transition-none relative"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(to right, hsl(38 33% 70%), hsl(42 55% 62%))",
              }}
            >
              {/* Thumb */}
              <div
                className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: "hsl(42 55% 62%)", boxShadow: "0 0 8px hsl(38 33% 70% / 0.8)" }}
              />
            </div>
          </div>

          {/* Buttons row */}
          <div className="flex items-center gap-3 px-4 py-2.5">
            {/* Play / Pause */}
            <button
              onClick={revealed ? handleToggle : handleReveal}
              className="w-8 h-8 flex items-center justify-center rounded-sm transition-all duration-200 hover:bg-white/5 shrink-0"
              style={{ color: "hsl(38 33% 70%)" }}
            >
              {playing
                ? <Pause className="w-4 h-4 fill-current" />
                : <Play className="w-4 h-4 fill-current ml-0.5" />
              }
            </button>

            {/* Volume */}
            <button
              onClick={handleMute}
              className="w-8 h-8 flex items-center justify-center rounded-sm transition-all duration-200 hover:bg-white/5 shrink-0"
              style={{ color: muted ? "rgba(240,237,232,0.3)" : "hsl(38 33% 70%)" }}
            >
              {muted
                ? <VolumeX className="w-4 h-4" />
                : <Volume2 className="w-4 h-4" />
              }
            </button>

            {/* Tempo */}
            <span className="text-[11px] tabular-nums" style={{ color: "rgba(240,237,232,0.45)" }}>
              {currentTime} / {duration}
            </span>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Label */}
            <span className="text-[10px] tracking-wide" style={{ color: "rgba(240,237,232,0.3)" }}>
              ATom's · Demonstração real
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
