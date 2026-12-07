import { brand, closing } from "@/data/site";
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";

export function Closing() {
  return (
    <footer className="wrap pb-10 pt-10 md:pb-14 md:pt-16">
      <AnimatedSection className="border-t border-line pt-14 md:pt-24">
        <AnimatedItem>
          <span aria-hidden className="block h-[3px] w-12 bg-accent" />
        </AnimatedItem>
        <AnimatedItem>
          <h2 className="display mt-8 max-w-[13ch] text-[clamp(2.75rem,8.6vw,8.5rem)]">
            {closing.headline}
          </h2>
        </AnimatedItem>

        <AnimatedItem className="mt-16 grid gap-10 border-t border-line pt-8 md:mt-28 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo_assinatura_original.png"
              alt="JS Montagem e Manutenção On-Offshore, logo original"
              width={546}
              height={177}
              loading="lazy"
              className="h-auto w-[220px] mix-blend-multiply"
            />
            <p className="label mt-3 text-muted">Logo original, sem alterações</p>
          </div>
          <div className="md:col-span-4">
            <p className="text-xl font-semibold tracking-[-0.02em]">
              {brand.signature}
            </p>
            <p className="mt-1 text-muted">{brand.preview}</p>
          </div>
          <div className="md:col-span-4">
            <p className="text-xl font-semibold tracking-[-0.02em]">{closing.credit}</p>
            <p className="mt-1 text-muted">{closing.creditLine}</p>
            <p className="label mt-6 max-w-[38ch] text-muted">{closing.disclaimer}</p>
          </div>
        </AnimatedItem>
      </AnimatedSection>
    </footer>
  );
}
