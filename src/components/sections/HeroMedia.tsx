"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { hero } from "@/data/site";
import { imgSrc, imgSrcSet } from "@/data/images";

/* Fotografia da hero com movimento lento de câmera no scroll. O vídeo,
   quando existir, entra por cima; sem ele nada muda. */
export function HeroMedia() {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<{ mp4?: string; webm?: string } | null>(null);
  const [playing, setPlaying] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "9%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.1]);

  useEffect(() => {
    const { mp4, webm, mobileMp4 } = hero.video;
    if (!mp4 && !webm && !mobileMp4) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSource(
      mobile && mobileMp4
        ? { mp4: mobileMp4 }
        : { mp4: mp4 ?? undefined, webm: webm ?? undefined },
    );
  }, []);

  useEffect(() => {
    if (!source) return;
    videoRef.current?.play().catch(() => setPlaying(false));
  }, [source]);

  return (
    <div ref={ref} className="hero-mask absolute inset-0 overflow-hidden rounded-[var(--radius)] bg-steel-soft">
      <motion.div style={{ y, scale }} className="absolute inset-0 will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imgSrc(hero.image)}
          srcSet={imgSrcSet(hero.image)}
          sizes="(max-width: 767px) 200vw, 100vw"
          alt={hero.image.alt}
          fetchPriority="high"
          decoding="async"
          style={{ objectPosition: hero.image.focus }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {source ? (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            aria-hidden
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
            onError={() => setPlaying(false)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
          >
            {source.webm ? <source src={source.webm} type="video/webm" /> : null}
            {source.mp4 ? <source src={source.mp4} type="video/mp4" /> : null}
          </video>
        ) : null}
      </motion.div>
      {playing && hero.video.conceptual ? (
        <span className="label absolute bottom-3 left-3 bg-white/90 px-2 py-1 text-[11px] text-foreground">
          Filme ilustrativo
        </span>
      ) : null}
    </div>
  );
}
