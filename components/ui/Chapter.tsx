import { cn } from "@/lib/utils";

/** Etiqueta de capítulo de Stitch: "CAPÍTULO 03 ─── ÍNDICE DE PRÁCTICA PROFESIONAL". */
export function Chapter({ n, label, className }: { n: string; label?: string; className?: string }) {
  return (
    <div className={cn("chapter", className)}>
      <span className="font-mono text-[0.8125rem] font-medium tabular-nums text-accent-text">CAPÍTULO {n}</span>
      <span aria-hidden className="h-px w-8 bg-[rgb(202_154_86/0.45)] sm:w-12" />
      {label && <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{label}</span>}
    </div>
  );
}
