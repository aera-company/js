"use client";

import { useEffect, useState } from "react";
import { nav } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background">
      <div className="wrap flex h-[var(--header)] items-center justify-between gap-6">
        <a href="#topo" aria-label="JS Montagem e Manutenção On-Offshore, início" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo_assinatura_original.png"
            alt="JS Montagem e Manutenção On-Offshore"
            width={546}
            height={177}
            className="h-9 w-auto md:h-10"
          />
        </a>

        <nav aria-label="Seções" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[15px]">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-2 text-foreground/75 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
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
        className="absolute inset-x-0 top-full border-b border-line bg-background md:hidden"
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
