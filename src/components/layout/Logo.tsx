import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Logotipo provisório (monograma + nome).
 * [PENDENTE] Substituir pelo arquivo oficial da marca quando fornecido (ex.: /public/logo.svg).
 */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-3 rounded-lg", className)}
      aria-label="V.R.C Imobiliária — página inicial"
    >
      <span className="relative grid size-10 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-navy via-brand to-tech shadow-soft transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 32 32" className="size-6 text-white" aria-hidden="true">
          <path d="M5 15.5 16 6l11 9.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.5 14.5 16 24l6.5-9.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("text-[1.05rem] font-bold tracking-tight", light ? "text-white" : "text-navy")}>V.R.C</span>
        <span className={cn("mt-1 text-[0.68rem] font-medium uppercase tracking-[0.22em]", light ? "text-slate-400" : "text-muted")}>
          Imobiliária
        </span>
      </span>
    </Link>
  );
}
