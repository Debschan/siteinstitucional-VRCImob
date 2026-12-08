import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { siteConfig, whatsappUrl, type SocialNetwork } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProvisionalBadge } from "@/components/ui/ProvisionalBadge";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { SocialIcon, WhatsAppIcon, socialLabels } from "@/components/icons/SocialIcons";

export const metadata = pageMetadata({
  title: "Contato",
  description:
    "Fale com a V.R.C Imobiliária. Atendimento consultivo para comprar, vender ou alugar imóveis na Zona Sul de São Paulo.",
  path: "/contato",
});

interface Channel {
  icon: LucideIcon;
  label: string;
  value: string | null;
  href?: string;
}

export default function ContactPage() {
  const { contact, social } = siteConfig;
  const whatsapp = whatsappUrl("Olá! Gostaria de falar com a V.R.C Imobiliária.");
  const socialEntries = Object.entries(social) as Array<[SocialNetwork, string]>;

  const channels: Channel[] = [
    { icon: Phone, label: "Telefone", value: contact.phone, href: contact.phone ? `tel:${contact.phone.replace(/\D/g, "")}` : undefined },
    { icon: Mail, label: "E-mail", value: contact.email, href: contact.email ? `mailto:${contact.email}` : undefined },
    { icon: MapPin, label: "Endereço", value: contact.address },
    { icon: Clock, label: "Horário de atendimento", value: contact.businessHours },
  ];

  return (
    <>
      <PageHero
        breadcrumb="Contato"
        eyebrow="Fale conosco"
        title="Vamos encontrar juntos o melhor caminho para o seu imóvel."
        description="Envie sua mensagem ou utilize um de nossos canais. Nossa equipe retorna com atendimento consultivo e personalizado."
      />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <Reveal className="rounded-[2rem] border border-line bg-white p-7 shadow-soft sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-navy">Envie sua mensagem</h2>
            <p className="mt-2 text-muted">Responderemos pelo e-mail informado.</p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-[36rem] animate-pulse rounded-2xl bg-surface" aria-hidden />}>
                <ContactForm />
              </Suspense>
            </div>
          </Reveal>

          <Reveal delay={100} as="aside" aria-labelledby="canais-title" className="space-y-5">
            <div id="canais" className="scroll-mt-28 rounded-[2rem] bg-gradient-to-br from-navy to-navy-700 p-7 text-white shadow-lift sm:p-9">
              <h2 id="canais-title" className="text-xl font-semibold">
                Informações comerciais
              </h2>
              <p className="mt-2 text-sm text-slate-300">{siteConfig.tagline}.</p>

              <ul className="mt-8 space-y-5">
                {channels.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-tech">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-slate-400">{label}</p>
                      {value ? (
                        href ? (
                          <a href={href} className="mt-1 block break-words font-medium hover:text-tech">
                            {value}
                          </a>
                        ) : (
                          <p className="mt-1 font-medium">{value}</p>
                        )
                      ) : (
                        <ProvisionalBadge className="mt-1.5" />
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses({ variant: "light", size: "lg", className: "mt-9 w-full" })}
                >
                  <WhatsAppIcon className="size-5 text-[#25D366]" />
                  Conversar no WhatsApp<span className="sr-only"> (abre em nova aba)</span>
                </a>
              )}
            </div>

            <div className="rounded-[2rem] border border-line bg-surface p-7 sm:p-9">
              <h2 className="font-semibold text-navy">Redes sociais</h2>
              {socialEntries.length > 0 ? (
                <ul className="mt-5 flex flex-wrap gap-3">
                  {socialEntries.map(([network, url]) => (
                    <li key={network}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-navy transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand"
                      >
                        <SocialIcon network={network} className="size-4" />
                        {socialLabels[network]}
                        <span className="sr-only"> (abre em nova aba)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-muted">
                  Perfis oficiais <ProvisionalBadge className="ml-1" />
                </p>
              )}
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
