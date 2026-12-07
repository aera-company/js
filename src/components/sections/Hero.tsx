import { hero } from "@/data/site";
import { HeroMedia } from "./HeroMedia";

/* Primeira dobra: tipografia sobre fundo claro e uma fotografia larga.
   Funciona como peça estática; o movimento é só acabamento. */
export function Hero() {
  return (
    <section id="topo" className="flex min-h-[calc(100svh-var(--header))] flex-col">
      <div className="wrap pt-8 md:pt-12">
        <h1 className="display text-[clamp(2.4rem,7.5vw,7.25rem)]">
          {hero.headline.map((line, i) => (
            <span key={line} className="line-mask">
              <span style={{ animationDelay: `${i * 110}ms` }}>{line}</span>
            </span>
          ))}
        </h1>

        <div className="fade-up mt-6 grid gap-6 md:mt-9 md:grid-cols-12 md:items-end md:gap-8" style={{ animationDelay: "350ms" }}>
          <p className="max-w-[38ch] text-lg leading-snug text-foreground/80 md:col-span-6 md:text-[22px]">
            {hero.support}
          </p>
          <ul className="label flex gap-5 text-foreground/80 md:col-span-6 md:justify-end md:gap-8">
            {hero.scope.map((item, i) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#c40f16]">0{i + 1}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap mt-7 flex flex-1 flex-col pb-5 md:mt-10 md:pb-8">
        <div className="relative min-h-[300px] flex-1 md:min-h-[320px]">
          <HeroMedia />
        </div>
      </div>
    </section>
  );
}
