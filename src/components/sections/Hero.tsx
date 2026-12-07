import { hero } from "@/data/site";
import { HeroMedia } from "./HeroMedia";

/* Primeira dobra: headline em fundo claro, fotografia larga de borda a borda
   e uma foto de apoio em primeiro plano. Parada, já é a peça institucional;
   o movimento é acabamento. */
export function Hero() {
  return (
    <section id="topo" className="flex min-h-[calc(100svh-var(--header))] flex-col">
      <div className="wrap pt-7 md:pt-11">
        <h1 className="display text-[clamp(2.5rem,7.4vw,7.25rem)]">
          {hero.headline.map((line, i) => (
            <span key={line} className="line-mask">
              <span style={{ animationDelay: `${i * 120}ms` }}>{line}</span>
            </span>
          ))}
        </h1>

        <div className="mt-5 grid gap-5 md:mt-8 md:grid-cols-12 md:items-end md:gap-8">
          <p
            className="fade-up max-w-[36ch] text-[17px] leading-[1.35] text-foreground/80 md:col-span-5 md:text-xl"
            style={{ animationDelay: "380ms" }}
          >
            {hero.subheadline}
          </p>
          <div
            className="fade-up label flex flex-wrap items-center gap-x-6 gap-y-2 text-foreground/80 md:col-span-7 md:justify-end md:gap-x-8"
            style={{ animationDelay: "520ms" }}
          >
            <ul className="flex gap-5 md:gap-8">
              {hero.scope.map((item, i) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="text-[#c40f16]">0{i + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
            <span className="hidden items-center gap-2 text-muted lg:flex">
              <span aria-hidden className="h-px w-6 bg-current" />
              {hero.place}
            </span>
          </div>
        </div>

        <div aria-hidden className="ruler fade-up mt-6 md:mt-8" style={{ animationDelay: "600ms" }} />
      </div>

      <div className="relative mt-0 min-h-[380px] flex-1 md:min-h-[400px]">
        <HeroMedia />
      </div>
    </section>
  );
}
