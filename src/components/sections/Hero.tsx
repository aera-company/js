import { brand, hero } from "@/data/site";
import { imageNote } from "@/data/images";
import { HeroMedia } from "./HeroMedia";

const hasVideo = Boolean(hero.video.mp4 || hero.video.webm || hero.video.mobileMp4);

export function Hero() {
  return (
    <section className="p-2 md:p-3">
      <div className="relative flex h-[calc(100svh-16px)] min-h-[560px] flex-col overflow-hidden rounded-[var(--radius)] bg-navy text-white md:h-[calc(100svh-24px)]">
        <HeroMedia />

        <header className="relative z-10 flex items-center justify-between gap-4 p-5 md:p-8">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo_simbolo_original.png"
              alt="Símbolo JS"
              width={44}
              height={44}
              className="h-10 w-10 rounded-full bg-white object-contain p-[3px] md:h-11 md:w-11"
            />
            <p className="text-[15px] font-medium leading-tight">
              {brand.name}
              <span className="block text-white/65">{brand.suffix}</span>
            </p>
          </div>
          <p className="label rounded-full border border-white/30 px-3.5 py-2 text-white/90 backdrop-blur-sm">
            {brand.preview}
          </p>
        </header>

        <div className="relative z-10 mt-auto p-5 pb-7 md:p-8 md:pb-10">
          <h1 className="display text-[clamp(2.5rem,7.4vw,7rem)]">
            {hero.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <div className="mt-6 flex flex-col gap-6 md:mt-9 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[34ch] text-lg leading-snug text-white/85 md:text-xl">
              {hero.support}
            </p>
            <div className="flex items-center justify-between gap-6 md:justify-end">
              <p className="label text-white/60">
                {hasVideo && hero.video.conceptual
                  ? "Filme conceitual, ilustrativo"
                  : `Imagem provisória · ${imageNote(hero.posterImage)}`}
              </p>
              <a
                href="#atuacao"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-navy transition-transform duration-200 active:scale-[0.97]"
              >
                Role
                <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" className="transition-transform duration-300 group-hover:translate-y-0.5">
                  <path d="M7 1v11M2.5 7.5 7 12l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
