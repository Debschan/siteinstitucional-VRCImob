import { Lightbulb, Users } from "lucide-react";
import { differentials, mission, values, vision } from "@/data/institutional";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { ProvisionalBadge } from "@/components/ui/ProvisionalBadge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaSection } from "@/components/sections/CtaSection";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = pageMetadata({
  title: "Sobre nós",
  description:
    "Conheça a V.R.C Imobiliária: corretoria com foco na Zona Sul de São Paulo, atendimento consultivo e compromisso com ética, segurança e transparência.",
  path: "/sobre",
});

const commitments = [
  {
    icon: Users,
    title: "Compromisso com clientes",
    description:
      "Suporte completo do primeiro contato à entrega das chaves: avaliação de mercado, negociação e verificação documental, priorizando sempre a tranquilidade de quem faz negócios conosco.",
  },
  {
    icon: Lightbulb,
    title: "Compromisso com inovação",
    description:
      "Buscamos continuamente formas mais simples e transparentes de conduzir a jornada imobiliária, com processos organizados, informação clara e canais de atendimento acessíveis.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="Sobre nós"
        eyebrow="Sobre a V.R.C"
        title="Simplicidade, segurança e transparência em cada negócio imobiliário."
        description="Uma corretoria com foco na Zona Sul de São Paulo, dedicada a conectar pessoas às melhores oportunidades da região."
      />

      {/* História e apresentação */}
      <section aria-labelledby="history-title" className="py-24 lg:py-32">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading id="history-title" eyebrow="Nossa história" title="Nascemos para tornar a jornada imobiliária mais simples." />
            <p className="mt-6 text-xs text-muted">
              Ano de fundação e marcos históricos: <ProvisionalBadge className="ml-1" />
            </p>
          </Reveal>
          <Reveal delay={100} className="space-y-6 text-pretty text-lg leading-relaxed text-muted">
            <p>
              Com foco na Zona Sul de São Paulo, a <strong className="font-semibold text-navy">VRC Imóveis</strong> nasceu com
              o propósito de tornar a jornada de comprar, vender ou alugar um imóvel mais simples, segura e transparente.
            </p>
            <p>
              Trabalhamos com atendimento consultivo e personalizado, entendendo o perfil e a necessidade de cada cliente
              para conectar pessoas às melhores oportunidades da região.
            </p>
            <p>
              Do primeiro contato à entrega das chaves, oferecemos suporte completo na avaliação de mercado, negociação e
              verificação documental, priorizando sempre a ética profissional e a tranquilidade de quem faz negócios
              conosco.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Missão, visão e valores */}
      <section aria-labelledby="mvv-title" className="bg-surface py-24 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading id="mvv-title" align="center" eyebrow="Propósito" title="Missão, visão e valores" />
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {[mission, vision].map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={index * 100}
                  className="relative overflow-hidden rounded-3xl border border-line bg-white p-8 shadow-soft sm:p-10"
                >
                  <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand to-tech" />
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-navy to-brand text-white">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="text-xl font-semibold text-navy">{item.title}</h3>
                  </div>
                  <p className="mt-6 text-pretty leading-relaxed text-muted">{item.description}</p>
                </Reveal>
              );
            })}
          </div>

          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={index * 80}
                  className="group rounded-3xl border border-line bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <Icon className="size-6 text-brand transition-colors group-hover:text-tech" aria-hidden />
                  <h3 className="mt-5 font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </Reveal>
              );
            })}
          </ul>
          <p className="mt-8 text-center text-xs text-muted">
            A missão reflete a descrição institucional da empresa. Visão e valores são uma proposta inicial{" "}
            <ProvisionalBadge label="validar com a diretoria" className="ml-1" />
          </p>
        </Container>
      </section>

      {/* Diferenciais competitivos */}
      <section aria-labelledby="diff-title" className="py-24 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              id="diff-title"
              eyebrow="Diferenciais competitivos"
              title="O que nos torna a escolha certa na Zona Sul."
              description="Combinamos conhecimento regional, proximidade e rigor técnico para entregar negócios mais seguros."
            />
          </Reveal>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {differentials.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal as="li" key={item.title} delay={index * 80} className="group bg-white p-8 transition-colors hover:bg-surface">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand/10 text-brand transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-tech group-hover:text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Compromissos */}
      <section aria-labelledby="commit-title" className="relative overflow-hidden bg-navy py-24 lg:py-32">
        <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <Container className="relative">
          <Reveal>
            <SectionHeading id="commit-title" tone="dark" align="center" eyebrow="Nossos compromissos" title="Com você, do início ao fim." />
          </Reveal>
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {commitments.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={index * 100}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition-colors hover:border-tech/40 sm:p-10"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-tech text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-300">{item.description}</p>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
