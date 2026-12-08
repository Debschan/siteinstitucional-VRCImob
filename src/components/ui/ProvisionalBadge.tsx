import { cn } from "@/lib/cn";

/** Sinaliza visualmente um conteúdo provisório, pendente de informação oficial. */
export function ProvisionalBadge({ label = "A definir", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-dashed border-amber-500/60 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800",
        className,
      )}
      title="Conteúdo provisório — informação ainda não fornecida"
    >
      {label}
    </span>
  );
}
