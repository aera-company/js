import { capabilities } from "@/data/site";
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";
import { Photo } from "@/components/ui/Photo";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Capabilities() {
  const { title, intro, image, columns, support, metrics } = capabilities;

  return (
    <section className="px-2 md:px-3">
      <div className="rounded-[var(--radius)] bg-navy py-20 text-white md:py-32">
        <AnimatedSection className="wrap">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-7">
              <AnimatedItem>
                <SectionLabel index="02" className="text-white/90">
                  Capacidade operacional
                </SectionLabel>
              </AnimatedItem>
              <AnimatedItem>
                <h2 className="display mt-6 max-w-[11ch] text-[clamp(2.5rem,6vw,5.5rem)]">
                  {title}
                </h2>
              </AnimatedItem>
              <AnimatedItem>
                <p className="mt-6 max-w-[36ch] text-lg leading-snug text-white/75 md:text-xl">
                  {intro}
                </p>
              </AnimatedItem>
            </div>
            <AnimatedItem className="md:col-span-5">
              <Photo
                image={image}
                sizes="(max-width: 767px) 92vw, 38vw"
                className="aspect-[4/3] rounded-[20px] md:aspect-[5/4]"
              />
            </AnimatedItem>
          </div>

          <div className="mt-14 grid md:mt-24 md:grid-cols-3 md:gap-8">
            {columns.map((col, i) => (
              <AnimatedItem key={col.title} className="border-t border-white/20 py-7 md:py-8">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] md:text-[28px]">
                    {col.title}
                  </h3>
                  <span className="label text-white/45">0{i + 1}</span>
                </div>
                <ul className="mt-6 space-y-2.5 text-[15px] leading-snug text-white/75 md:text-base">
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </AnimatedItem>
            ))}
          </div>

          <AnimatedItem className="flex flex-col gap-3 border-t border-white/20 pt-7 md:flex-row md:items-baseline md:gap-8">
            <p className="label shrink-0 text-white/45">Processos de apoio</p>
            <p className="text-lg leading-snug text-white/90 md:text-xl">
              {support.join(" · ")}
            </p>
          </AnimatedItem>

          {metrics.enabled && metrics.items.length > 0 ? (
            <dl className="mt-14 grid grid-cols-2 gap-8 border-t border-white/20 pt-8 md:grid-cols-4">
              {metrics.items.map((m) => (
                <div key={m.label}>
                  <dd className="display text-5xl">{m.value}</dd>
                  <dt className="label mt-2 text-white/60">{m.label}</dt>
                </div>
              ))}
            </dl>
          ) : null}
        </AnimatedSection>
      </div>
    </section>
  );
}
