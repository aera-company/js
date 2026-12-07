type Props = { children: React.ReactNode; index?: string; className?: string };

/* Rótulo de seção: marca vermelha curta, número e texto em mono. */
export function SectionLabel({ children, index, className = "" }: Props) {
  return (
    <span className={`label inline-flex items-center gap-3 ${className}`}>
      <span aria-hidden className="h-[2px] w-6 bg-accent" />
      {index ? <span className="opacity-60">{index}</span> : null}
      <span>{children}</span>
    </span>
  );
}
