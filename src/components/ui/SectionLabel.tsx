type Props = { children: React.ReactNode; index: string; className?: string };

/* Numeração discreta de seção: marca vermelha, número e nome. */
export function SectionLabel({ children, index, className = "" }: Props) {
  return (
    <p className={`label flex items-center gap-3 ${className}`}>
      <span aria-hidden className="h-[2px] w-5 bg-accent" />
      <span className="opacity-75">{index}</span>
      <span>{children}</span>
    </p>
  );
}
