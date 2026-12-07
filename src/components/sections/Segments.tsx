"use client";

import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, useState } from "react";
import { segments } from "@/data/site";
import { imgSrc, imgSrcSet } from "@/data/images";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GridLines } from "@/components/ui/GridLines";

// Rolagem, em telas, que cada segmento ocupa enquanto a cena está presa.
const SCREENS_PER_SEGMENT = 0.7;

/* Barra fina de progresso de um segmento, ligada direto ao scroll. */
function SegmentBar({ progress, index, total }: { progress: MotionValue<number>; index: number; total: number }) {
  const scaleX = useTransform(progress, [index / total, (index + 1) / total], [0, 1]);
  return (
    <span className="relative block h-[2px] flex-1 overflow-hidden bg-white/20">
      <motion.span style={{ scaleX }} className="absolute inset-0 origin-left bg-white" />
    </span>
  );
}

/* Cena presa: o título rola normalmente; depois o painel fica fixo na tela
   e o scroll passa por Naval & Offshore, Industrial e Civil antes de
   liberar a página. Rolagem nativa, sem sequestro. */
export function Segments() {
  const { items, title } = segments;
  const total = items.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 64px", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(total - 1, Math.max(0, Math.floor(v * total)));
    setActive((prev) => (prev === next ? prev : next));
  });

  // Clique numa aba: rola até o trecho daquele segmento.
  const goTo = (i: number) => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!track || !sticky) return;
    const header = 64;
    const start = track.getBoundingClientRect().top + window.scrollY - header;
    const distance = track.offsetHeight - sticky.offsetHeight;
    const top = start + distance * ((i + 0.15) / total);
    if (window.__lenis) window.__lenis.scrollTo(top, { duration: 1 });
    else window.scrollTo({ top });
  };

  const current = items[active];

  return (
    <section id="atuacao" className="relative bg-blue text-white">
      <GridLines />

      <div className="wrap relative pb-10 pt-20 md:pb-16 md:pt-36">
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
      </div>

      <div
        ref={trackRef}
        className="relative"
        style={{ height: `calc(100svh - var(--header) + ${total * SCREENS_PER_SEGMENT * 100}svh)` }}
      >
        <div
          ref={stickyRef}
          className="sticky top-[var(--header)] flex h-[calc(100svh-var(--header))] flex-col justify-start overflow-hidden pt-[6svh] md:justify-center md:pt-0"
        >
          <div className="wrap grid gap-y-4 md:grid-cols-12 md:gap-x-8">
            {/* Lista (desktop) e abas (mobile). */}
            <div className="md:col-span-4 md:flex md:flex-col md:justify-center">
              <div role="tablist" aria-label="Áreas de atuação" className="grid grid-cols-[1.4fr_1fr_0.8fr] gap-2 md:block">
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
                      onClick={() => goTo(i)}
                      className={`border px-2 py-2.5 text-center text-[14px] md:text-left transition-colors duration-500 md:flex md:w-full md:items-baseline md:gap-5 md:border-x-0 md:border-b-0 md:border-t md:px-0 md:py-6 md:text-[28px] md:font-semibold md:leading-tight md:tracking-[-0.025em] ${
                        selected
                          ? "border-white bg-white text-blue md:bg-transparent md:text-white"
                          : "border-white/30 text-white/70 md:border-white/25 md:text-white/45 md:hover:text-white/80"
                      }`}
                    >
                      <span className={`label hidden w-6 font-normal tracking-normal md:block ${selected ? "text-white" : ""}`}>0{i + 1}</span>
                      <span className="md:hidden">{s.short}</span>
                      <span className="hidden md:inline">{s.title}</span>
                    </button>
                  );
                })}
                <span aria-hidden className="hidden border-t border-white/25 md:block" />
              </div>

              <div aria-hidden className="mt-4 flex gap-2 md:mt-8">
                {items.map((s, i) => (
                  <SegmentBar key={s.id} progress={scrollYProgress} index={i} total={total} />
                ))}
              </div>
              <p className="label mt-3 hidden text-white/55 md:block">
                0{active + 1} / 0{total} · role para avançar
              </p>
            </div>

            <div id="painel-atuacao" role="tabpanel" aria-labelledby={`tab-${current.id}`} className="md:col-span-7 md:col-start-6">
              <div className="relative h-[36svh] overflow-hidden rounded-[var(--radius)] bg-white/10 md:h-[52svh]">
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
                    className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                    }`}
                  />
                ))}
                {current.image.kind === "conceitual" ? (
                  <span className="label absolute bottom-3 left-3 bg-white/90 px-2 py-1 text-[11px] text-foreground">Imagem ilustrativa</span>
                ) : null}
              </div>

              <div key={current.id} className="fade-up mt-5 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-8">
                <p className="max-w-[30ch] text-lg leading-snug md:text-2xl">{current.text}</p>
                <ul className="grid grid-cols-2 gap-x-4 text-[14px] leading-snug text-white/75 md:block md:text-base">
                  {current.scope.map((item) => (
                    <li key={item} className="border-t border-white/20 py-2 md:py-2.5 md:last:border-b">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
