import { infrastructure, projects } from "@/data/site";
import {
  MaskReveal,
  Parallax,
  Reveal,
  RevealTitle,
} from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { SectionLabel } from "@/components/ui/SectionLabel";

// Proporções do mosaico de registros no desktop.
const spans = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
];
const ratios = [
  "md:aspect-[16/10]",
  "md:aspect-auto",
  "md:aspect-auto",
  "md:aspect-[16/9]",
];

export function Infrastructure() {
  const { title, text, image, facilities, equipment, metrics } = infrastructure;

  return (
    <section id="estrutura" className="py-20 md:py-36">
      <div className="wrap">
        <div className="grid gap-y-10 md:grid-cols-12 md:gap-x-8">
          <Reveal className="md:col-span-3">
            <SectionLabel index="04">Estrutura e experiência</SectionLabel>
          </Reveal>
          <div className="md:col-span-9">
            <h2 className="display max-w-[13ch] text-[clamp(2.25rem,6vw,5.75rem)]">
              <RevealTitle>{title}</RevealTitle>
            </h2>
            <Reveal>
              <p className="mt-6 max-w-[40ch] text-lg leading-snug text-muted md:mt-8 md:text-[22px]">
                {text}
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="wrap mt-12 md:mt-20">
        <MaskReveal>
          <Parallax
            className="aspect-[4/3] rounded-[var(--radius)] bg-steel-soft md:aspect-[21/9]"
            amount={4}
          >
            <Photo image={image} sizes="100vw" />
          </Parallax>
        </MaskReveal>
      </div>

      <div className="wrap mt-12 grid gap-y-12 md:mt-20 md:grid-cols-12 md:gap-x-8">
        <Reveal className="md:col-span-3">
          <p className="label text-muted">Instalações</p>
        </Reveal>
        <ol className="grid gap-8 md:col-span-9 md:grid-cols-3">
          {facilities.map((f, i) => (
            <li key={f.title} className="border-t border-foreground pt-4">
              <Reveal delay={i * 0.08}>
                <span className="label text-muted">0{i + 1}</span>
                <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em]">
                  {f.title}
                </h3>
                <p className="mt-2 max-w-[30ch] leading-snug text-muted">
                  {f.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="md:col-span-3">
          <p className="label text-muted">Equipamentos</p>
        </Reveal>
        <Reveal className="md:col-span-9">
          <ul className="flex flex-col border-t border-line text-lg md:flex-row md:text-xl">
            {equipment.map((item) => (
              <li
                key={item}
                className="border-b border-line py-4 md:flex-1 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        {metrics.enabled && metrics.items.length > 0 ? (
          <dl className="grid grid-cols-2 gap-8 border-t border-line pt-8 md:col-span-9 md:col-start-4 md:grid-cols-4">
            {metrics.items.map((m) => (
              <div key={m.label}>
                <dd className="display text-5xl">{m.value}</dd>
                <dt className="label mt-2 text-muted">{m.label}</dt>
              </div>
            ))}
          </dl>
        ) : null}
      </div>

      <div className="wrap mt-20 md:mt-36">
        <div className="flex flex-col gap-4 border-t border-foreground pt-6 md:flex-row md:items-baseline md:justify-between">
          <Reveal>
            <h3 className="display text-[clamp(1.75rem,3.2vw,3rem)]">
              {projects.title}
            </h3>
          </Reveal>
          <Reveal>
            <p className="max-w-[34ch] text-muted md:text-right md:text-lg">
              {projects.text}
            </p>
          </Reveal>
        </div>
      </div>

      {/* Mobile: trilho horizontal com encaixe. Desktop: mosaico assimétrico. */}
      <div className="wrap">
        <ul className="rail -mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:mx-0 md:mt-12 md:grid md:grid-cols-12 md:gap-4 md:overflow-visible md:px-0">
          {projects.items.map((p, i) => (
            <li
              key={p.category}
              className={`w-[82vw] shrink-0 snap-center md:w-auto ${spans[i]}`}
            >
              <figure className="flex h-full flex-col">
                <MaskReveal
                  delay={(i % 2) * 0.1}
                  className={`relative aspect-[4/3] flex-1 overflow-hidden rounded-[var(--radius)] bg-steel-soft ${ratios[i]}`}
                >
                  <Photo
                    image={p.image}
                    sizes="(max-width: 767px) 82vw, 56vw"
                  />
                </MaskReveal>
                <figcaption className="mt-3 flex items-baseline gap-3 text-[15px] md:text-base">
                  <span className="label text-muted">0{i + 1}</span>
                  {p.category}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
