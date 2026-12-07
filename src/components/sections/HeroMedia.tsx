"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { hero } from "@/data/site";
import { imgSrc } from "@/data/images";

const ease = [0.22, 1, 0.36, 1] as const;

/* Fotografia principal com deriva lenta e parallax leve, mais uma foto de
   apoio em primeiro plano que se desloca em outra velocidade. O vídeo,
   quando existir, entra por cima da principal. Sem movimento, tudo fica
   parado na composição final. */
export function HeroMedia() {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<{ mp4?: string; webm?: string } | null>(
    null,
  );
  const [playing, setPlaying] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const backY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const frontY = useTransform(scrollYProgress, [0, 1], [0, -56]);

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

  const { desktop, mobile } = hero.sources;

  return (
    <div ref={ref} className="absolute inset-0">
      <div className="hero-mask absolute inset-0 overflow-hidden bg-steel-soft">
        <motion.div
          style={{ y: backY }}
          className="absolute inset-x-0 -inset-y-[6%] will-change-transform"
        >
          <picture>
            <source media="(max-width: 767px)" srcSet={mobile} />
            {}
            <img
              src={desktop[1].src}
              srcSet={desktop.map((d) => `${d.src} ${d.width}w`).join(", ")}
              sizes="100vw"
              alt={hero.image.alt}
              fetchPriority="high"
              decoding="async"
              className="hero-drift absolute inset-0 h-full w-full object-cover object-[50%_58%] md:object-[50%_30%]"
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
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
            >
              {source.webm ? (
                <source src={source.webm} type="video/webm" />
              ) : null}
              {source.mp4 ? <source src={source.mp4} type="video/mp4" /> : null}
            </video>
          ) : null}
        </motion.div>

        {/* Marcadores de canto, de linguagem técnica. */}
        <span
          aria-hidden
          className="absolute left-5 top-5 h-3 w-3 border-l border-t border-white/80 md:left-8 md:top-7"
        />
        <span
          aria-hidden
          className="absolute right-5 top-5 h-3 w-3 border-r border-t border-white/80 md:right-8 md:top-7"
        />
        <span
          aria-hidden
          className="absolute bottom-5 left-5 h-3 w-3 border-b border-l border-white/80 md:bottom-7 md:left-8"
        />

        {playing && hero.video.conceptual ? (
          <span className="label absolute bottom-5 left-10 bg-white/90 px-2 py-1 text-[11px] text-foreground md:left-14">
            Filme ilustrativo
          </span>
        ) : null}
      </div>

      {/* Primeiro plano: foto de apoio, com deslocamento próprio no scroll. */}
      <div className="wrap pointer-events-none absolute inset-0">
        <div className="relative h-full">
          <motion.div
            style={{ y: frontY }}
            className="absolute bottom-5 right-0 w-[40%] max-w-[168px] md:bottom-9 md:w-[23%] md:max-w-[300px]"
          >
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 1 }}
              className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius)] bg-steel-soft shadow-[0_18px_40px_-18px_rgba(12,18,38,0.55)] ring-[3px] ring-background md:ring-4"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc(hero.support, 800)}
                alt={hero.support.alt}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
