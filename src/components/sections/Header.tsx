"use client";

import { useEffect, useState } from "react";
import { nav } from "@/data/site";

/* Cabeçalho fixo. Sobre a hero fica transparente, com texto branco; ao
   passar da primeira dobra ganha fundo claro. */
export function Header() {
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const hero = document.getElementById("topo");
      const limit = hero ? hero.offsetHeight - 72 : 0;
      setOverHero(window.scrollY < limit);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const clear = overHero && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,color] duration-500 ${
        clear ? "border-white/20 bg-transparent text-white" : "border-line bg-background text-foreground"
      }`}
    >
      <div className="wrap flex h-[var(--header)] items-center justify-between gap-6">
        <a href="#topo" aria-label="JS Montagem e Manutenção On-Offshore, início" className="shrink-0 rounded-[2px] bg-white px-2 py-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo_assinatura_original.png"
            alt="JS Montagem e Manutenção On-Offshore"
            width={546}
            height={177}
            className="h-8 w-auto md:h-9"
          />
        </a>

        <nav aria-label="Seções" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[15px]">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative py-2 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                    clear ? "text-white/85 hover:text-white" : "text-foreground/75 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 flex h-11 items-center gap-2.5 px-2 text-[15px] md:hidden"
        >
          {open ? "Fechar" : "Menu"}
          <span aria-hidden className="relative block h-3 w-5">
            <span className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Seções"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-background text-foreground md:hidden"
      >
        <ul className="wrap pb-4">
          {nav.map((item, i) => (
            <li key={item.href} className="border-t border-line first:border-t-0">
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-4 text-2xl font-semibold tracking-[-0.02em]"
              >
                {item.label}
                <span className="label text-muted">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
