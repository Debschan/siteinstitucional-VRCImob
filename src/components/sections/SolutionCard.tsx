import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Solution } from "@/data/solutions";

export function SolutionCard({ solution }: { solution: Solution }) {
  const Icon = solution.icon;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-gradient-to-br from-tech/20 to-brand/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <span className="relative grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand/10 to-tech/10 text-brand ring-1 ring-brand/10 transition-colors duration-300 group-hover:from-brand group-hover:to-tech group-hover:text-white">
        <Icon className="size-5" aria-hidden />
      </span>
      <h3 className="relative mt-6 text-lg font-semibold text-navy">{solution.title}</h3>
      <p className="relative mt-2 flex-1 text-sm leading-relaxed text-muted">{solution.summary}</p>
      <Link
        href={`/solucoes#${solution.slug}`}
        className="relative mt-6 inline-flex items-center gap-1.5 self-start rounded-md text-sm font-semibold text-brand transition-colors after:absolute after:inset-0 hover:text-navy"
      >
        Ver detalhes<span className="sr-only"> sobre {solution.title}</span>
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </Link>
    </article>
  );
}
