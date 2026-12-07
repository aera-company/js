/* Linhas verticais finas nas divisões de 3 colunas do grid, o mesmo
   motivo técnico da hero. Vai dentro de uma seção relative. */
export function GridLines({ tone = "light" }: { tone?: "light" | "dark" }) {
  const color = tone === "light" ? "bg-white/[0.08]" : "bg-foreground/[0.06]";
  return (
    <div aria-hidden className="wrap pointer-events-none absolute inset-0 hidden md:block">
      <div className="relative h-full">
        {[0, 25, 50, 75, 100].map((left) => (
          <span key={left} className={`absolute bottom-0 top-0 w-px ${color}`} style={{ left: `${left}%` }} />
        ))}
      </div>
    </div>
  );
}
