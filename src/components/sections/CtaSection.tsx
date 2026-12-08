import { ArrowRight } from "lucide-react";
import { whatsappUrl } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/icons/SocialIcons";

interface CtaSectionProps {
  title?: string;
  description?: string;
}

export function CtaSection({
  title = "Vamos conversar sobre o seu próximo negócio?",
  description = "Conte o que você procura. Nossa equipe entende sua necessidade e indica o melhor caminho para comprar, vender ou alugar na Zona Sul.",
}: CtaSectionProps) {
  const whatsapp = whatsappUrl("Olá! Gostaria de falar com a V.R.C Imobiliária.");
  return (
    <section aria-labelledby="cta-title" className="py-20 lg:py-28">
      <Container>
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy via-navy-700 to-brand px-6 py-16 text-center shadow-lift sm:px-12 lg:py-20">
          <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-70" />
          <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-tech/30 blur-3xl" />
          <div aria-hidden className="absolute -bottom-32 -left-20 -z-10 size-80 rounded-full bg-brand/40 blur-3xl" />
          <h2 id="cta-title" className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-slate-300">{description}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contato" variant="light" size="lg">
              Entre em contato
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </ButtonLink>
            {whatsapp && (
              <ButtonLink href={whatsapp} variant="outline-light" size="lg" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-4" />
                WhatsApp<span className="sr-only"> (abre em nova aba)</span>
              </ButtonLink>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
