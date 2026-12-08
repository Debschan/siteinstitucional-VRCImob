import {
  Compass,
  Eye,
  HeartHandshake,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Target,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

/** Diferenciais extraídos da proposta institucional informada. */
export const differentials: Feature[] = [
  {
    icon: MapPinned,
    title: "Especialistas na Zona Sul",
    description:
      "Foco regional que se traduz em leitura precisa dos bairros, da dinâmica de preços e das oportunidades locais.",
  },
  {
    icon: UserRoundCheck,
    title: "Atendimento consultivo",
    description:
      "Cada cliente é atendido de forma personalizada, a partir do entendimento real do seu perfil e da sua necessidade.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança documental",
    description:
      "Verificação documental criteriosa em todas as etapas, priorizando a tranquilidade de quem faz negócios conosco.",
  },
  {
    icon: HeartHandshake,
    title: "Ética e transparência",
    description:
      "Relações conduzidas com clareza, informação acessível e ética profissional do primeiro contato ao fechamento.",
  },
];

/** Etapas da jornada descrita pela empresa: do primeiro contato à entrega das chaves. */
export const journey = [
  { step: "01", title: "Primeiro contato", description: "Entendemos seu objetivo, perfil e prazos." },
  { step: "02", title: "Avaliação de mercado", description: "Análise fundamentada do imóvel e da região." },
  { step: "03", title: "Negociação", description: "Mediação ética para um acordo equilibrado." },
  { step: "04", title: "Verificação documental", description: "Checagem da documentação das partes e do imóvel." },
  { step: "05", title: "Entrega das chaves", description: "Suporte completo até a conclusão do negócio." },
] as const;

export const mission: Feature = {
  icon: Target,
  title: "Missão",
  description:
    "Tornar a jornada de comprar, vender ou alugar um imóvel mais simples, segura e transparente, conectando pessoas às melhores oportunidades da Zona Sul de São Paulo.",
};

export const vision: Feature = {
  icon: Eye,
  title: "Visão",
  description:
    "Ser reconhecida como referência em atendimento consultivo e confiável no mercado imobiliário da Zona Sul de São Paulo.",
};

export const values: Feature[] = [
  { icon: ShieldCheck, title: "Ética profissional", description: "Integridade em cada orientação e negociação." },
  { icon: Sparkles, title: "Transparência", description: "Informação clara para decisões seguras." },
  { icon: UserRoundCheck, title: "Personalização", description: "Atendimento sob medida para cada perfil." },
  { icon: Compass, title: "Tranquilidade", description: "Suporte completo do início ao fim." },
];
