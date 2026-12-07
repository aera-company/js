"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { capabilities } from "@/data/site";
import { MaskReveal, Reveal, RevealTitle } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Capabilities() {
  const [open, setOpen] = useState<number | null>(0);
  const { title, intro, image, groups, partnerNote } = capabilities;

  return (
    <section id="competencias" className="bg-paper py-20 md:py-36">
      <div className="wrap grid gap-y-12 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-[calc(var(--header)+3rem)]">
            <Reveal>
              <SectionLabel index="03">Competências técnicas</SectionLabel>
            </Reveal>
            <h2 className="display mt-8 max-w-[12ch] text-[clamp(2rem,4.6vw,4.25rem)]">
              <RevealTitle>{title}</RevealTitle>
            </h2>
            <Reveal>
              <p className="mt-6 max-w-[32ch] text-lg leading-snug text-muted md:text-xl">{intro}</p>
            </Reveal>
            <MaskReveal className="relative mt-10 hidden aspect-[4/3] max-w-[420px] overflow-hidden rounded-[var(--radius)] bg-steel-soft md:block">
              <Photo image={image} sizes="30vw" />
            </MaskReveal>
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <ul className="border-b border-line">
            {groups.map((group, i) => {
              const isOpen = open === i;
              const id = `competencia-${i}`;
              return (
                <li key={group.title} className="border-t border-line">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-baseline gap-4 py-5 text-left md:gap-6 md:py-6"
                    >
                      <span className={`label w-6 shrink-0 transition-colors duration-300 ${isOpen ? "text-accent" : "text-muted"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">
                        <span className="block text-xl font-semibold leading-tight tracking-[-0.02em] md:text-2xl">
                          {group.title}
                        </span>
                        <span className="mt-1 block text-[15px] leading-snug text-muted md:text-base">
                          {group.summary}
                        </span>
                      </span>
                      <span aria-hidden className="relative mt-2 block h-3.5 w-3.5 shrink-0 self-start md:mt-3">
                        <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
                        <span className={`absolute left-1/2 top-0 h-full w-px bg-current transition-transform duration-300 ${isOpen ? "scale-y-0" : ""}`} />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={id}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <ul className="pb-7 pl-10 text-[15px] leading-snug md:pl-12 md:text-[17px]">
                          {group.items.map((item) => (
                            <li key={item} className="flex gap-3 py-1.5">
                              <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-steel" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
          <p className="label mt-5 max-w-[60ch] text-muted">{partnerNote}</p>
        </div>
      </div>
    </section>
  );
}
