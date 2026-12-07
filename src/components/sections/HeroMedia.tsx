"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { hero } from "@/data/site";

/* Fotografia de fundo da hero: entra por máscara, deriva muito devagar e
   desce um pouco com o scroll. O take, quando existe, cruza por cima da
   foto já carregada. Com movimento reduzido, fica a fotografia parada. */
export function HeroMedia({ onVideo }: { onVideo?: (playing: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<{ mp4?: string; webm?: string } | null>(null);
  const [playing, setPlaying] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  useEffect(() => {
    const { mp4, webm, mobileMp4 } = hero.video;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const next = mobile
      ? mobileMp4
        ? { mp4: mobileMp4 }
        : null
      : mp4 || webm
        ? { mp4: mp4 ?? undefined, webm: webm ?? undefined }
        : null;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (next) setSource(next);
  }, []);

  useEffect(() => {
    if (!source) return;
    videoRef.current?.play().catch(() => setPlaying(false));
  }, [source]);

  useEffect(() => {
    onVideo?.(playing);
  }, [playing, onVideo]);

  const { desktop, mobile } = hero.sources;

  return (
    <div ref={ref} className="hero-mask absolute inset-0 overflow-hidden bg-blue">
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[2%] -bottom-[12%] will-change-transform">
        <div className="hero-drift absolute inset-0">
          <picture>
            <source media="(max-width: 767px)" srcSet={mobile} />
            { }
            <img
              src={desktop[1].src}
              srcSet={desktop.map((d) => `${d.src} ${d.width}w`).join(", ")}
              sizes="100vw"
              alt={hero.image.alt}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[50%_20%] md:object-[60%_40%]"
            />
          </picture>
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
              className={`absolute inset-0 h-full w-full object-cover object-[60%_40%] transition-opacity duration-1000 ${playing ? "opacity-100" : "opacity-0"}`}
            >
              {source.webm ? <source src={source.webm} type="video/webm" /> : null}
              {source.mp4 ? <source src={source.mp4} type="video/mp4" /> : null}
            </video>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}
