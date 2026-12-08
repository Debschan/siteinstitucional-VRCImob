import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  breadcrumb: string;
}

/** Cabeçalho padrão das páginas internas, com breadcrumb semântico. */
export function PageHero({ eyebrow, title, description, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pb-20 pt-36 lg:pb-24 lg:pt-44">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div aria-hidden className="absolute -right-32 -top-32 -z-10 size-[30rem] rounded-full bg-brand/30 blur-[110px]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-tech/40 to-transparent" />
      <Container>
        <nav aria-label="Trilha de navegação">
          <ol className="flex items-center gap-1.5 text-xs text-slate-400">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Início
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page" className="text-slate-200">
              {breadcrumb}
            </li>
          </ol>
        </nav>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-tech">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-slate-300">{description}</p>
      </Container>
    </section>
  );
}
