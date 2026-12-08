import { ArrowRight, Check } from "lucide-react";
import { solutions } from "@/data/solutions";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CtaSection } from "@/components/sections/CtaSection";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = pageMetadata({
  title: "Soluções",
  description:
    "Compra, venda, locação, avaliação de mercado, negociação e verificação documental na Zona Sul de São Paulo, com atendimento consultivo da V.R.C Imobiliária.",
  path: "/solucoes",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Soluções"
        eyebrow="Nossas soluções"
        title="Tudo o que seu negócio imobiliário precisa, em um só lugar."
        description="Serviços integrados para comprar, vender ou alugar com segurança — com acompanhamento próximo em cada etapa."
      />

      <nav aria-label="Atalhos para as soluções" className="sticky top-18 z-30 border-b border-line bg-white/90 backdrop-blur-xl">
        <Container>
          <ul className="-mx-2 flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
            {solutions.map((s) => (
              <li key={s.slug} className="shrink-0">
                <a
                  href={`#${s.slug}`}
                  className="inline-flex rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-navy"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <div className="py-16 lg:py-24">
        <Container className="space-y-6 lg:space-y-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            const reversed = index % 2 === 1;
            return (
              <Reveal
                as="article"
                key={solution.slug}
                aria-labelledby={`${solution.slug}-title`}
              >
                <div
                  id={solution.slug}
                  className={cn(
                    "group grid scroll-mt-40 overflow-hidden rounded-[2rem] border border-line bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift",
                    reversed ? "lg:grid-cols-[1.2fr_0.8fr]" : "lg:grid-cols-[0.8fr_1.2fr]",
                  )}
                >
                  <div
                    className={cn(
                      "relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-navy to-navy-700 p-8 sm:p-10",
                      reversed && "lg:order-2",
                    )}
                  >
                    <div aria-hidden className="bg-grid absolute inset-0 opacity-80" />
                    <div aria-hidden className="absolute -bottom-20 -right-20 size-64 rounded-full bg-tech/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100 lg:opacity-60" />
                    <span className="relative text-sm font-semibold tabular-nums text-tech">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="relative mt-16 grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-brand to-tech text-white shadow-[0_12px_32px_-8px_rgb(0_174_239/0.6)] transition-transform duration-300 group-hover:scale-105 lg:mt-24">
                      <Icon className="size-7" aria-hidden />
                    </span>
                    <p className="relative mt-6 max-w-xs text-pretty text-lg font-medium leading-snug text-white/90">
                      {solution.summary}
                    </p>
                  </div>

                  <div className={cn("p-8 sm:p-10 lg:p-12", reversed && "lg:order-1")}>
                    <h2 id={`${solution.slug}-title`} className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                      {solution.title}
                    </h2>
                    <p className="mt-4 text-pretty leading-relaxed text-muted">{solution.description}</p>

                    <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-brand">Benefícios</h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-1">
                      {solution.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3 text-ink">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-tech/15 text-brand">
                            <Check className="size-3" strokeWidth={3} aria-hidden />
                          </span>
                          {benefit}
                        </li>
                      ))}
                    </ul>

                    <ButtonLink href={`/contato?assunto=${solution.slug}`} className="mt-9">
                      Solicitar informações<span className="sr-only"> sobre {solution.title}</span>
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </ButtonLink>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </Container>
      </div>

      <CtaSection
        title="Não encontrou exatamente o que procura?"
        description="Fale com a nossa equipe. Entendemos o seu cenário e indicamos a melhor solução para o seu objetivo."
      />
    </>
  );
}
