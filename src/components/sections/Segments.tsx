"use client";

import { useState } from "react";
import { segments } from "@/data/site";
import { imgSrc, imgSrcSet } from "@/data/images";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/* Seletor editorial: a lista de segmentos comanda uma fotografia ampla.
   No mobile a lista vira abas roláveis acima da imagem. */
export function Segments() {
  const [active, setActive] = useState(0);
  const { items, title } = segments;
  const current = items[active];

  return (
    <section id="atuacao" className="bg-blue py-20 text-white md:py-36">
      <div className="wrap">
        <div className="grid gap-y-10 md:grid-cols-12 md:gap-x-8">
          <Reveal className="md:col-span-3">
            <SectionLabel index="02">Áreas de atuação</SectionLabel>
          </Reveal>
          <h2 className="display text-[clamp(2rem,4.6vw,4.25rem)] md:col-span-9">
            <RevealTitle>{title[0]}</RevealTitle>
            <RevealTitle delay={0.08} className="text-white/65">
              {title[1]}
            </RevealTitle>
          </h2>
        </div>

        <Reveal className="mt-12 grid gap-y-6 md:mt-24 md:grid-cols-12 md:gap-x-8">
          <div
            role="tablist"
            aria-label="Áreas de atuação"
            className="rail -mx-5 flex gap-2 overflow-x-auto px-5 md:col-span-4 md:mx-0 md:block md:overflow-visible md:px-0"
          >
            {items.map((s, i) => {
              const selected = i === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={selected}
                  aria-controls="painel-atuacao"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group shrink-0 border px-4 py-2.5 text-left text-[15px] transition-colors duration-300 md:flex md:w-full md:items-baseline md:gap-5 md:border-x-0 md:border-b-0 md:border-t md:px-0 md:py-6 md:text-[28px] md:font-semibold md:leading-tight md:tracking-[-0.025em] ${
                    selected
                      ? "border-white bg-white text-blue md:bg-transparent md:text-white"
                      : "border-white/30 text-white/70 md:border-white/25 md:text-white/60 md:hover:text-white/85"
                  }`}
                >
                  <span className={`label hidden w-6 font-normal tracking-normal md:block ${selected ? "text-white" : ""}`}>
                    0{i + 1}
                  </span>
                  <span>{s.title}</span>
                </button>
              );
            })}
            <span aria-hidden className="hidden border-t border-white/25 md:block" />
          </div>

          <div
            id="painel-atuacao"
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            className="md:col-span-7 md:col-start-6"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius)] bg-white/10 md:aspect-[16/10]">
              {items.map((s, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={s.id}
                  src={imgSrc(s.image)}
                  srcSet={imgSrcSet(s.image)}
                  sizes="(max-width: 767px) 92vw, 56vw"
                  alt={i === active ? s.image.alt : ""}
                  aria-hidden={i !== active}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    i === active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
                  }`}
                />
              ))}
            </div>

            <div key={current.id} className="fade-up mt-6 grid gap-6 md:mt-8 md:grid-cols-2 md:gap-8">
              <p className="max-w-[30ch] text-xl leading-snug md:text-2xl">{current.text}</p>
              <ul className="text-[15px] leading-snug text-white/75 md:text-base">
                {current.scope.map((item) => (
                  <li key={item} className="border-t border-white/20 py-2.5 last:border-b">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
