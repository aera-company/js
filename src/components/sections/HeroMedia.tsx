"use client";

import { useEffect, useRef, useState } from "react";
import { hero } from "@/data/site";

/* Pôster sempre presente. O filme entra por cima quando existe, pode tocar
   e o usuário não pediu movimento reduzido. Sem vídeo, nada muda. */
export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<{ mp4?: string; webm?: string } | null>(null);
  const [playing, setPlaying] = useState(false);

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
    <div className="absolute inset-0 overflow-hidden">
      <picture>
        <source media="(max-width: 767px)" srcSet={hero.posterMobile} />
        { }
        <img
          src={hero.poster}
          alt={hero.posterImage.alt}
          fetchPriority="high"
          decoding="async"
          className="hero-media absolute inset-0 h-full w-full object-cover"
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
          {source.webm ? <source src={source.webm} type="video/webm" /> : null}
          {source.mp4 ? <source src={source.mp4} type="video/mp4" /> : null}
        </video>
      ) : null}
      {/* Véu para leitura do texto, mais denso na base. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,17,26,0.55)_0%,rgba(11,17,26,0.18)_34%,rgba(11,17,26,0.82)_100%)]"
      />
    </div>
  );
}
