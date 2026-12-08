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
  /** true enquanto os dados de contato forem fictícios (exibe aviso no rodapé). */
  isExampleData: boolean;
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

/**
 * Normaliza a URL pública do site: aceita valores sem protocolo (assume https)
 * e, se o valor for inválido, usa um fallback em vez de quebrar o build.
 */
function resolveSiteUrl(raw: string | undefined): string {
  const fallback = "http://localhost:3000";
  const value = raw?.trim();
  if (!value) return fallback;
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    console.warn(`[site] NEXT_PUBLIC_SITE_URL inválida ("${value}"). Usando ${fallback}.`);
    return fallback;
  }
}

export const siteConfig: SiteConfig = {
  name: "V.R.C Imobiliária",
  legalName: "V.R.C Imobiliária",
  shortName: "VRC Imóveis",
  tagline: "Corretoria imobiliária na Zona Sul de São Paulo",
  description:
    "Corretoria imobiliária com foco na Zona Sul de São Paulo. Atendimento consultivo para comprar, vender ou alugar com segurança, transparência e suporte completo — da avaliação de mercado à entrega das chaves.",
  region: "Zona Sul de São Paulo",
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  locale: "pt_BR",
  // ⚠️ [EXEMPLO] Dados fictícios para demonstração. Substitua pelos oficiais
  // e altere isExampleData para false antes de publicar.
  isExampleData: true,
  creci: "00000-J", // [EXEMPLO]
  contact: {
    phone: "(11) 0000-0000", // [EXEMPLO]
    whatsapp: "5511000000000", // [EXEMPLO] apenas dígitos, com DDI e DDD
    email: "contato@exemplo.com.br", // [EXEMPLO]
    address: "Rua Exemplo, 123 – Zona Sul, São Paulo – SP", // [EXEMPLO]
    businessHours: "Segunda a sexta, das 9h às 18h · Sábado, das 9h às 13h", // [EXEMPLO]
  },
  social: {
    // [EXEMPLO] Links genéricos; troque pelos perfis oficiais
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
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
