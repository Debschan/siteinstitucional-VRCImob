import { ArrowRight } from "lucide-react";
import { solutions } from "@/data/solutions";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SolutionCard } from "./SolutionCard";

export function SolutionsPreview() {
  return (
    <section aria-labelledby="solutions-title" className="relative bg-surface py-24 lg:py-32">
      <div aria-hidden className="bg-grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
      <Container className="relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              id="solutions-title"
              eyebrow="Nossas soluções"
              title="Suporte completo em cada etapa do negócio imobiliário."
              description="Da avaliação ao fechamento, reunimos os serviços que você precisa para decidir com segurança."
            />
          </Reveal>
          <Reveal delay={100}>
            <ButtonLink href="/solucoes" variant="ghost" className="-ml-5 lg:ml-0">
              Ver todas as soluções
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, index) => (
            <Reveal as="li" key={solution.slug} delay={(index % 3) * 90}>
              <SolutionCard solution={solution} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
