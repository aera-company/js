import { records, type RecordGroup } from "@/data/site";
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";
import { Photo } from "@/components/ui/Photo";
import { SectionLabel } from "@/components/ui/SectionLabel";

/* Cada grupo tem uma composição própria de fotos. */
function Gallery({ group, index }: { group: RecordGroup; index: number }) {
  const [a, b, c] = group.images;
  const r = "rounded-[20px]";

  if (index === 0) {
    return (
      <div className="grid gap-3 md:grid-cols-12">
        <Photo image={a} sizes="(max-width: 767px) 92vw, 62vw" className={`${r} aspect-[16/9] md:col-span-12 md:aspect-[21/9]`} />
        <Photo image={b} sizes="(max-width: 767px) 92vw, 38vw" className={`${r} aspect-[4/3] md:col-span-7`} />
        {c ? <Photo image={c} sizes="(max-width: 767px) 92vw, 26vw" className={`${r} aspect-[4/3] md:col-span-5 md:aspect-auto`} /> : null}
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="grid gap-3 md:grid-cols-12 md:items-end">
        <Photo image={b} sizes="(max-width: 767px) 92vw, 24vw" className={`${r} aspect-[4/3] md:col-span-5 md:aspect-[5/6]`} />
        <Photo image={a} sizes="(max-width: 767px) 92vw, 38vw" className={`${r} aspect-[16/10] md:col-span-7`} />
      </div>
    );
  }
  return (
    <div className="grid gap-3 md:grid-cols-12 md:items-start">
      <Photo image={a} sizes="(max-width: 767px) 92vw, 38vw" className={`${r} aspect-[16/10] md:col-span-7`} />
      <Photo image={b} sizes="(max-width: 767px) 92vw, 24vw" className={`${r} aspect-[4/3] md:col-span-5 md:mt-16`} />
    </div>
  );
}

export function Records() {
  return (
    <section className="wrap py-20 md:py-32">
      <AnimatedSection>
        <AnimatedItem>
          <SectionLabel index="03">{records.title}</SectionLabel>
        </AnimatedItem>
        <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <AnimatedItem>
            <h2 className="display max-w-[12ch] text-[clamp(2.25rem,5.2vw,4.75rem)]">
              O trabalho, visto de perto.
            </h2>
          </AnimatedItem>
          <AnimatedItem>
            <p className="label max-w-[30ch] text-muted md:text-right">{records.notice}</p>
          </AnimatedItem>
        </div>
      </AnimatedSection>

      <div className="mt-12 md:mt-20">
        {records.groups.map((g, i) => (
          <AnimatedSection
            key={g.id}
            className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-8 md:py-16"
          >
            <AnimatedItem className="md:col-span-4">
              <div className="md:sticky md:top-10">
                <span className="label text-muted">0{i + 1}</span>
                <h3 className="mt-3 text-3xl font-semibold leading-none tracking-[-0.03em] md:text-[40px]">
                  {g.title}
                </h3>
                <p className="mt-4 max-w-[30ch] text-base leading-snug text-muted md:text-lg">
                  {g.text}
                </p>
              </div>
            </AnimatedItem>
            <AnimatedItem className="md:col-span-8">
              <Gallery group={g} index={i} />
            </AnimatedItem>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
