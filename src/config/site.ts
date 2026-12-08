/**
 * Configuração institucional central.
 *
 * ⚠️ CONTEÚDO PROVISÓRIO: campos com valor `null` ainda não foram fornecidos
 * pela empresa. A interface trata esses campos de forma explícita (exibe
 * "A definir" ou oculta o elemento) — nenhum dado institucional é inventado.
 * Preencha aqui assim que as informações oficiais estiverem disponíveis.
 */

export type SocialNetwork = "instagram" | "facebook" | "linkedin" | "youtube";

export interface SiteConfig {
  name: string;
  legalName: string;
  shortName: string;
  tagline: string;
  description: string;
  region: string;
  url: string;
  locale: string;
  /** Registro no CRECI (obrigatório para corretoras). */
  creci: string | null;
  contact: {
    /** Telefone no formato de exibição, ex.: "(11) 0000-0000". */
    phone: string | null;
    /** WhatsApp apenas com dígitos, incluindo DDI e DDD, ex.: "5511900000000". */
    whatsapp: string | null;
    email: string | null;
    address: string | null;
    businessHours: string | null;
  };
  social: Partial<Record<SocialNetwork, string>>;
}

export const siteConfig: SiteConfig = {
  name: "V.R.C Imobiliária",
  legalName: "V.R.C Imobiliária",
  shortName: "VRC Imóveis",
  tagline: "Corretoria imobiliária na Zona Sul de São Paulo",
  description:
    "Corretoria imobiliária com foco na Zona Sul de São Paulo. Atendimento consultivo para comprar, vender ou alugar com segurança, transparência e suporte completo — da avaliação de mercado à entrega das chaves.",
  region: "Zona Sul de São Paulo",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000",
  locale: "pt_BR",
  creci: null, // [PENDENTE] Número do CRECI
  contact: {
    phone: null, // [PENDENTE] Telefone comercial
    whatsapp: null, // [PENDENTE] Número de WhatsApp (o botão só aparece quando preenchido)
    email: null, // [PENDENTE] E-mail comercial
    address: null, // [PENDENTE] Endereço do escritório
    businessHours: null, // [PENDENTE] Horário de atendimento
  },
  social: {
    // [PENDENTE] Ex.: instagram: "https://instagram.com/perfil"
  },
};

export const navigation = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre nós" },
  { href: "/solucoes", label: "Soluções" },
  { href: "/contato", label: "Contato" },
] as const;

export function whatsappUrl(message?: string): string | null {
  const number = siteConfig.contact.whatsapp?.replace(/\D/g, "");
  if (!number) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}
