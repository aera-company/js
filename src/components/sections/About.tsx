import { about } from "@/data/site";
import { MaskReveal, Reveal, RevealTitle, Rule } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function About() {
  return (
    <section id="sobre" className="wrap py-20 md:py-36">
      <div className="grid gap-y-10 md:grid-cols-12 md:gap-x-8">
        <Reveal className="md:col-span-3">
          <SectionLabel index="01">Sobre a JS</SectionLabel>
        </Reveal>
        <div className="md:col-span-9">
          <h2 className="display max-w-[22ch] text-[clamp(2rem,4.6vw,4.25rem)]">
            <RevealTitle>{about.title}</RevealTitle>
          </h2>
        </div>
      </div>

      <div className="mt-12 grid gap-y-12 md:mt-24 md:grid-cols-12 md:gap-x-8">
        <MaskReveal className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius)] bg-steel-soft md:col-span-5 md:col-start-1">
          <Photo image={about.image} sizes="(max-width: 767px) 92vw, 38vw" />
        </MaskReveal>

        <div className="md:col-span-6 md:col-start-7 md:flex md:flex-col md:justify-between">
          <Reveal>
            <p className="max-w-[30ch] text-[22px] leading-[1.3] tracking-[-0.01em] md:text-[28px]">
              {about.text}
            </p>
          </Reveal>

          <div className="mt-10 md:mt-16">
            <dl>
              {about.facts.map((fact, i) => (
                <Reveal
                  key={fact.label}
                  delay={i * 0.06}
                  className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-t border-line py-4 md:grid-cols-[10rem_1fr] md:py-5"
                >
                  <dt className="label text-muted">{fact.label}</dt>
                  <dd className="text-lg leading-snug md:text-xl">
                    {fact.value}
                  </dd>
                </Reveal>
              ))}
            </dl>
            <Rule className="text-line" />
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-y-8 md:mt-28 md:grid-cols-12 md:gap-x-8">
        <Reveal className="md:col-span-3">
          <p className="label text-muted">Valores e princípios</p>
        </Reveal>
        <ul className="grid gap-8 md:col-span-9 md:grid-cols-3">
          {about.values.map((value, i) => (
            <li key={value.title} className="border-t border-foreground pt-4">
              <Reveal delay={i * 0.08}>
                <h3 className="text-xl font-semibold tracking-[-0.02em]">
                  {value.title}
                </h3>
                <p className="mt-2 max-w-[32ch] leading-snug text-muted">
                  {value.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
