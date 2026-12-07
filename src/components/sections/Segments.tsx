"use client";

import { useState } from "react";
import { segments } from "@/data/site";
import { imageNote, imgSrc, imgSrcSet } from "@/data/images";
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";

/* Três painéis. No desktop o painel ativo abre e os outros recolhem;
   no mobile ficam empilhados, todos abertos. */
export function Segments() {
  const [active, setActive] = useState(0);

  return (
    <section id="atuacao" className="wrap scroll-mt-6 py-20 md:py-32">
      <AnimatedSection>
        <AnimatedItem>
          <SectionLabel index="01">Áreas de atuação</SectionLabel>
        </AnimatedItem>
        <AnimatedItem>
          <h2 className="display mt-6 max-w-[18ch] text-[clamp(2.25rem,5.2vw,4.75rem)]">
            Três setores, o mesmo rigor de execução.
          </h2>
        </AnimatedItem>

        <AnimatedItem className="mt-10 md:mt-16">
          <ul className="flex flex-col gap-3 md:h-[min(68vh,620px)] md:flex-row">
            {segments.map((s, i) => {
              const open = i === active;
              return (
                <li
                  key={s.id}
                  className="relative min-w-0 overflow-hidden rounded-[var(--radius)] bg-navy text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:basis-0"
                  style={{ flexGrow: open ? 3.2 : 1 }}
                  onMouseEnter={() => setActive(i)}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="relative block aspect-[4/3] w-full text-left md:aspect-auto md:h-full"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imgSrc(s.image)}
                      srcSet={imgSrcSet(s.image)}
                      sizes="(max-width: 767px) 92vw, 60vw"
                      alt={s.image.alt}
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "md:scale-100 md:opacity-100" : "md:scale-105 md:opacity-70"}`}
                    />
                    <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,17,26,0.1)_30%,rgba(11,17,26,0.86)_100%)]" />
                    <span className="label absolute left-5 top-5 text-white/75">0{i + 1}</span>
                    <span className="absolute inset-x-5 bottom-5 md:inset-x-7 md:bottom-7">
                      <span className="block text-[clamp(1.5rem,2.4vw,2.25rem)] font-semibold leading-none tracking-[-0.03em] md:whitespace-nowrap">
                        {s.title}
                      </span>
                      <span
                        className={`mt-3 block max-w-[44ch] text-[15px] leading-snug text-white/85 transition-opacity duration-500 md:w-[44ch] md:text-base ${open ? "md:opacity-100 md:delay-200" : "md:pointer-events-none md:absolute md:opacity-0"}`}
                      >
                        {s.text}
                        <span className="label mt-3 block text-white/55">{imageNote(s.image)}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </AnimatedItem>
      </AnimatedSection>
    </section>
  );
}
