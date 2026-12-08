import { ArrowRight } from "lucide-react";
import { journey } from "@/data/institutional";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutPreview() {
  return (
    <section aria-labelledby="about-title" className="relative py-24 lg:py-32">
      <Container className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionHeading
            id="about-title"
            eyebrow="Quem somos"
            title={
              <>
                Uma corretoria feita para tornar sua jornada <span className="text-gradient-brand">mais simples</span>.
              </>
            }
            description="Com foco na Zona Sul de São Paulo, a VRC Imóveis nasceu com o propósito de tornar a jornada de comprar, vender ou alugar um imóvel mais simples, segura e transparente."
          />
          <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted">
            Trabalhamos com atendimento consultivo e personalizado, entendendo o perfil e a necessidade de cada cliente
            para conectar pessoas às melhores oportunidades da região, sempre com ética profissional.
          </p>
          <ButtonLink href="/sobre" variant="secondary" className="mt-9">
            Conheça nossa história
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </ButtonLink>
        </Reveal>

        <Reveal delay={120}>
          <ol className="relative space-y-3 rounded-3xl border border-line bg-surface/60 p-4 sm:p-6" aria-label="Etapas da jornada">
            {journey.map((item, index) => (
              <li
                key={item.step}
                className="group relative flex items-start gap-5 rounded-2xl bg-white p-5 shadow-soft ring-1 ring-line/70 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-navy to-brand text-sm font-semibold text-white transition-transform duration-300 group-hover:scale-105">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-semibold text-navy">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.description}</p>
                </div>
                {index < journey.length - 1 && (
                  <span aria-hidden className="absolute -bottom-3 left-[2.65rem] h-3 w-px bg-line sm:left-[2.7rem]" />
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
