import {
  ChartLine,
  FileCheck,
  Handshake,
  House,
  KeyRound,
  Search,
  type LucideIcon,
} from "lucide-react";

export interface Solution {
  slug: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  description: string;
  benefits: string[];
}

/**
 * Serviços derivados da descrição institucional fornecida
 * (compra, venda, locação, avaliação de mercado, negociação e verificação documental).
 */
export const solutions: Solution[] = [
  {
    slug: "compra",
    icon: Search,
    title: "Compra de imóveis",
    summary: "Curadoria de oportunidades alinhadas ao seu perfil e objetivo.",
    description:
      "Entendemos a necessidade de cada cliente — moradia, expansão ou investimento — e selecionamos imóveis na Zona Sul que realmente fazem sentido, conduzindo visitas, análise e proposta com transparência.",
    benefits: [
      "Seleção de imóveis conforme perfil e orçamento",
      "Conhecimento aprofundado dos bairros da Zona Sul",
      "Acompanhamento em visitas e propostas",
    ],
  },
  {
    slug: "venda",
    icon: House,
    title: "Venda de imóveis",
    summary: "Posicionamento correto do imóvel para vender com segurança.",
    description:
      "Estruturamos a venda do seu imóvel a partir de uma avaliação realista de mercado, com divulgação qualificada e filtragem de interessados, para que a negociação avance com agilidade e segurança.",
    benefits: [
      "Precificação embasada no mercado local",
      "Atendimento a compradores qualificados",
      "Condução completa até a assinatura",
    ],
  },
  {
    slug: "locacao",
    icon: KeyRound,
    title: "Locação",
    summary: "Intermediação de aluguel simples e transparente para as duas partes.",
    description:
      "Conectamos proprietários e locatários com critério, apoiando a definição de condições, a análise do perfil do locatário e a formalização do contrato, para uma locação tranquila desde o início.",
    benefits: [
      "Análise criteriosa de perfil",
      "Orientação sobre condições e garantias",
      "Contratos claros e bem formalizados",
    ],
  },
  {
    slug: "avaliacao",
    icon: ChartLine,
    title: "Avaliação de mercado",
    summary: "Valor de referência fundamentado em dados da região.",
    description:
      "Analisamos características do imóvel, localização e transações comparáveis na região para indicar um valor de referência coerente, apoiando decisões de venda, compra ou locação.",
    benefits: [
      "Análise comparativa de mercado",
      "Leitura das particularidades de cada bairro",
      "Base sólida para negociar",
    ],
  },
  {
    slug: "negociacao",
    icon: Handshake,
    title: "Negociação",
    summary: "Mediação profissional para acordos equilibrados.",
    description:
      "Atuamos como ponte entre as partes, alinhando expectativas, prazos e condições com ética e objetividade, para que o acordo seja vantajoso e seguro para todos os envolvidos.",
    benefits: [
      "Mediação ética e imparcial",
      "Alinhamento de prazos e condições",
      "Mais previsibilidade no fechamento",
    ],
  },
  {
    slug: "documentacao",
    icon: FileCheck,
    title: "Verificação documental",
    summary: "Checagem da documentação para negociar com tranquilidade.",
    description:
      "Acompanhamos a verificação da documentação do imóvel e das partes envolvidas, orientando cada etapa até a entrega das chaves para reduzir riscos e evitar surpresas.",
    benefits: [
      "Conferência de documentos do imóvel e das partes",
      "Orientação em cada etapa do processo",
      "Redução de riscos na transação",
    ],
  },
];
