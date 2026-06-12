import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface SectionVideoBackgroundProps {
  src: string;
  poster?: string;
  opacity?: number;
  className?: string;
}

export const SectionVideoBackground = ({
  src,
  poster,
  opacity = 0.55,
  className = "",
}: SectionVideoBackgroundProps) => {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Fade in após mount
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduce) return;

    v.play().catch(() => {});

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.01 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <div
      aria-hidden
      className={`absolute inset-0 pointer-events-none z-0 ${className}`}
      style={{
        opacity: visible ? opacity : 0,
        transition: "opacity 1.8s ease",
      }}
    >
      {reduce ? (
        poster ? (
          <img src={poster} alt="" className="absolute inset-0 w-full h-full object-cover" />
        ) : null
      ) : (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Tonalização — garante legibilidade */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, hsl(0 0% 4% / 0.82) 0%, hsl(0 0% 4% / 0.5) 60%, hsl(0 0% 4% / 0.6) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, hsl(0 0% 4%) 0%, transparent 18%, transparent 82%, hsl(0 0% 4%) 100%)",
        }}
      />
    </div>
  );
};
