import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navigation, siteConfig, type SocialNetwork } from "@/config/site";
import { solutions } from "@/data/solutions";
import { Container } from "@/components/ui/Container";
import { SocialIcon, socialLabels } from "@/components/icons/SocialIcons";
import { Logo } from "./Logo";

export function Footer() {
  const { contact, social, creci } = siteConfig;
  const socialEntries = Object.entries(social) as Array<[SocialNetwork, string]>;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-900 text-slate-300">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand/20 blur-3xl"
      />
      <Container className="relative">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-400">{siteConfig.description}</p>
            <p className="mt-4 text-xs text-slate-500">
              CRECI: {creci ?? <span className="italic text-amber-300/80">[a definir]</span>}
            </p>
          </div>

          <nav aria-labelledby="footer-links" className="lg:col-span-2">
            <h2 id="footer-links" className="text-sm font-semibold text-white">
              Navegação
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-tech">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-solutions" className="lg:col-span-3">
            <h2 id="footer-solutions" className="text-sm font-semibold text-white">
              Soluções
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {solutions.map((s) => (
                <li key={s.slug}>
                  <Link href={`/solucoes#${s.slug}`} className="transition-colors hover:text-tech">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">Contato</h2>
            <address className="mt-5 space-y-3 text-sm not-italic">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-tech" aria-hidden />
                <span>{contact.address ?? `${siteConfig.region} · endereço a definir`}</span>
              </p>
              <p className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-tech" aria-hidden />
                {contact.phone ? (
                  <a href={`tel:${contact.phone.replace(/\D/g, "")}`} className="hover:text-tech">
                    {contact.phone}
                  </a>
                ) : (
                  <span className="italic text-amber-300/80">Telefone a definir</span>
                )}
              </p>
              <p className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-tech" aria-hidden />
                {contact.email ? (
                  <a href={`mailto:${contact.email}`} className="hover:text-tech">
                    {contact.email}
                  </a>
                ) : (
                  <span className="italic text-amber-300/80">E-mail a definir</span>
                )}
              </p>
            </address>

            <div className="mt-6">
              {socialEntries.length > 0 ? (
                <ul className="flex gap-3" aria-label="Redes sociais">
                  {socialEntries.map(([network, url]) => (
                    <li key={network}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${socialLabels[network]} (abre em nova aba)`}
                        className="grid size-10 place-items-center rounded-full border border-white/10 transition-all hover:-translate-y-0.5 hover:border-tech/60 hover:text-tech"
                      >
                        <SocialIcon network={network} className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs italic text-amber-300/80">Redes sociais a definir</p>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. Todos os direitos reservados.
          </p>
          {siteConfig.isExampleData ? (
            <p className="text-amber-300/80">Dados de contato ilustrativos (exemplo).</p>
          ) : (
            <p>{siteConfig.tagline}</p>
          )}
        </div>
      </Container>
    </footer>
  );
}
