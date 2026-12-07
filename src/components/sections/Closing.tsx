import { clients, closing } from "@/data/site";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GridLines } from "@/components/ui/GridLines";

// Marcas só são publicadas quando validadas. Em desenvolvimento a faixa
// aparece com espaços vazios para avaliar o desenho.
const showClients = clients.items.length > 0 || process.env.NODE_ENV !== "production";

function ClientsBand() {
  const slots = clients.items.length > 0 ? clients.items : Array.from({ length: clients.placeholderSlots }, () => null);
  return (
    <div className="border-b border-white/20 pb-14 md:pb-20">
      <p className="label text-white/60">{clients.title}</p>
      <ul className="mt-6 grid grid-cols-2 gap-px bg-white/15 md:grid-cols-6">
        {slots.map((c, i) => (
          <li key={c?.name ?? i} className="flex h-24 items-center justify-center bg-blue px-6">
            {c ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.logo} alt={c.name} loading="lazy" className="max-h-10 w-auto brightness-0 invert" />
            ) : (
              <span className="label text-white/30">Marca a validar</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Closing() {
  return (
    <footer id="contato">
      <div className="relative bg-blue py-20 text-white md:py-32">
        <GridLines />
        <div className="wrap relative">
          {showClients ? <ClientsBand /> : null}

          <div className={`grid gap-y-12 md:grid-cols-12 md:gap-x-8 ${showClients ? "pt-14 md:pt-20" : ""}`}>
            <div className="md:col-span-7">
              <Reveal>
                <SectionLabel index="05">Contato</SectionLabel>
              </Reveal>
              <h2 className="display mt-8 max-w-[11ch] text-[clamp(2.5rem,6.6vw,6.25rem)]">
                <RevealTitle>{closing.headline}</RevealTitle>
              </h2>
            </div>

            <Reveal className="md:col-span-4 md:col-start-9 md:self-end">
              <dl>
                <div className="border-t border-white/25 py-4">
                  <dt className="label text-white/70">Comercial</dt>
                  <dd className="mt-1 text-xl">{closing.contactName}</dd>
                </div>
                <div className="border-t border-white/25 py-4">
                  <dt className="label text-white/70">Telefone e WhatsApp</dt>
                  <dd className="mt-1 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-xl">
                    <a href={closing.phoneHref} className="underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
                      {closing.phoneLabel}
                    </a>
                    <a href={closing.whatsappHref} target="_blank" rel="noreferrer" className="label text-white/70 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white">
                      Abrir WhatsApp
                    </a>
                  </dd>
                </div>
                <div className="border-y border-white/25 py-4">
                  <dt className="label text-white/70">E-mail</dt>
                  <dd className="mt-1 text-xl">
                    <a href={`mailto:${closing.email}`} className="break-all underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
                      {closing.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="bg-paper">
        <div className="wrap flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between md:py-12">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo_assinatura_original.png"
              alt={closing.company}
              width={546}
              height={177}
              loading="lazy"
              className="h-auto w-[230px]"
            />
            <p className="mt-4 text-[15px] text-muted">{closing.company}</p>
          </div>
          <div className="label text-muted md:text-right">
            <p className="text-foreground">{closing.credit}</p>
            <p className="mt-1">{closing.preview}</p>
            <p className="mt-3">{closing.disclaimer}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
