"use client";

import { useState } from "react";
import { hero, segments } from "@/data/site";
import { imgSrc } from "@/data/images";
import { HeroMedia } from "./HeroMedia";

/* Primeira dobra imersiva: fotografia de borda a borda, tipografia integrada
   à imagem, linhas do grid e faixa de segmentos. Parada, já é a peça. */
export function Hero() {
  const [filmPlaying, setFilmPlaying] = useState(false);
  const note = filmPlaying ? "Filme ilustrativo" : "Imagem ilustrativa";

  return (
    <section id="topo" className="relative flex h-[100svh] min-h-[600px] flex-col overflow-hidden bg-blue text-white md:min-h-[680px]">
      <HeroMedia onVideo={setFilmPlaying} />

      {/* Leitura do texto: azul institucional à esquerda e na base, nunca sobre toda a foto. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,64,0.25)_0%,rgba(8,18,64,0)_30%,rgba(8,18,64,0.35)_55%,rgba(8,18,64,0.9)_100%)] md:bg-[linear-gradient(90deg,rgba(8,18,64,0.82)_0%,rgba(8,18,64,0.55)_34%,rgba(8,18,64,0)_60%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 hidden h-[22%] bg-[linear-gradient(180deg,rgba(8,18,64,0.5)_0%,rgba(8,18,64,0)_100%)] md:block"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 hidden h-[38%] bg-[linear-gradient(0deg,rgba(8,18,64,0.72)_0%,rgba(8,18,64,0)_100%)] md:block"
      />

      {/* Grid técnico: linhas finas nas divisões de 3 colunas. */}
      <div aria-hidden className="wrap pointer-events-none absolute inset-0 hidden md:block">
        <div className="relative h-full">
          {[0, 25, 50, 75, 100].map((left, i) => (
            <span
              key={left}
              className="grid-line absolute bottom-0 top-0 w-px bg-white/[0.12]"
              style={{ left: `${left}%`, animationDelay: `${200 + i * 90}ms` }}
            />
          ))}
        </div>
      </div>

      <span className="label absolute right-5 top-[calc(var(--header)+12px)] text-[11px] text-white/60 md:hidden">{note}</span>

      <div className="wrap relative mt-auto pb-8 md:mb-0 md:mt-0 md:flex md:flex-1 md:flex-col md:justify-center md:pb-0 md:pt-[var(--header)]">
        <div>
          <p className="fade-up label flex items-center gap-3 text-white/80" style={{ animationDelay: "150ms" }}>
            <span aria-hidden className="h-[2px] w-8 bg-accent" />
            {hero.eyebrow}
          </p>
          <h1 className="display mt-5 text-[clamp(2.5rem,5.2vw,6.25rem)] md:mt-7">
            {hero.headline.map((line, i) => (
              <span key={line} className="line-mask">
                <span style={{ animationDelay: `${250 + i * 130}ms` }}>{line}</span>
              </span>
            ))}
          </h1>
          <p
            className="fade-up mt-5 max-w-[40ch] text-[17px] leading-[1.4] text-white/85 md:mt-8 md:text-[21px]"
            style={{ animationDelay: "650ms" }}
          >
            {hero.subheadline}
          </p>

          {/* Registro real da JS, em destaque discreto. */}
          <a
            href={hero.record.href}
            className="fade-up group mt-10 hidden items-center gap-4 md:inline-flex"
            style={{ animationDelay: "850ms" }}
          >
            <span className="relative block h-[68px] w-[104px] overflow-hidden rounded-[2px] ring-1 ring-white/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc(hero.record.image, 800)}
                alt={hero.record.image.alt}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </span>
            <span className="label block text-white/70">
              {hero.record.label}
              <span className="mt-1 flex items-center gap-2 text-[13px] text-white">
                {hero.record.cta}
                <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </span>
          </a>
        </div>

        <ul className="fade-up label mt-6 flex flex-wrap gap-x-4 gap-y-1 text-white/75 md:hidden" style={{ animationDelay: "800ms" }}>
          {segments.items.map((s, i) => (
            <li key={s.id} className="flex items-center gap-1.5">
              <span className="text-accent">0{i + 1}</span>
              {s.title}
            </li>
          ))}
        </ul>
      </div>

      {/* Faixa de segmentos e localização (desktop). */}
      <div className="fade-up relative hidden md:block" style={{ animationDelay: "950ms" }}>
        <div className="wrap">
          <div className="grid grid-cols-4 border-t border-white/25">
            {segments.items.map((s, i) => (
              <a
                key={s.id}
                href="#atuacao"
                className="group flex items-baseline gap-3 py-6 pr-6 text-[17px] text-white/85 transition-colors duration-300 hover:text-white lg:text-lg"
              >
                <span className="label text-accent">0{i + 1}</span>
                <span className="relative">
                  {s.title}
                  <span aria-hidden className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100" />
                </span>
              </a>
            ))}
            <div className="label flex flex-col items-end justify-center gap-1 py-6 text-right text-white/60">
              <span>
                {hero.place} · {hero.coordinates}
              </span>
              <span className="text-[11px] text-white/45">{note}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
