import { BadgeCheck } from "lucide-react";
import { differentials } from "@/data/institutional";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const benefits = [
  "Decisões embasadas em avaliação de mercado",
  "Negociação conduzida com ética e clareza",
  "Menos riscos com verificação documental",
  "Um único ponto de contato do início ao fim",
];

export function Differentials() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden bg-navy py-24 lg:py-32">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div aria-hidden className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-tech/60 to-transparent" />
      <Container className="relative grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            id="why-title"
            tone="dark"
            eyebrow="Por que a V.R.C"
            title="Confiança construída com método, proximidade e ética."
            description="Priorizamos a tranquilidade de quem faz negócios conosco. Cada etapa é conduzida com transparência e acompanhamento próximo."
          />
          <ul className="mt-10 space-y-4">
            {benefits.map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate-200">
                <BadgeCheck className="mt-0.5 size-5 shrink-0 text-tech" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2">
          {differentials.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal
                as="li"
                key={item.title}
                delay={index * 90}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-tech/40 hover:bg-white/[0.07]"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-tech text-white shadow-[0_8px_24px_-8px_rgb(0_174_239/0.6)]">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
