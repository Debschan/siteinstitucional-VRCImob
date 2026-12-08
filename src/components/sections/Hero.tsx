import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroVisual } from "./HeroVisual";

const highlights = ["Atendimento consultivo", "Avaliação de mercado", "Verificação documental"];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[36rem] rounded-full bg-brand/30 blur-[120px]" />
      <div aria-hidden className="absolute -bottom-40 -left-40 -z-10 size-[28rem] rounded-full bg-tech/15 blur-[120px]" />

      <Container className="grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-tech opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-tech" />
            </span>
            Corretoria imobiliária · Zona Sul de São Paulo
          </p>

          <h1
            id="hero-title"
            className="mt-7 text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]"
          >
            Negócios imobiliários na Zona Sul com <span className="text-gradient">segurança e transparência</span>.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-300">
            Conectamos pessoas e empresas às melhores oportunidades da região, com atendimento consultivo e suporte
            completo para comprar, vender ou alugar — do primeiro contato à entrega das chaves.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/solucoes" size="lg">
              Conheça nossas soluções
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/contato" size="lg" variant="outline-light">
              Entre em contato
            </ButtonLink>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-tech/15 text-tech">
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}
