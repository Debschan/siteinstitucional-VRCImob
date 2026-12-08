# V.R.C Imobiliária — Site institucional

Site institucional da V.R.C Imobiliária, uma corretoria imobiliária com foco na Zona Sul de São Paulo.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router), React 19 e TypeScript
- Tailwind CSS v4, com os tokens de design em `src/app/globals.css`
- Lucide Icons
- Inter auto-hospedada via `@fontsource-variable/inter` (o site não faz nenhuma requisição a servidores do Google)

Não usamos Framer Motion: as animações de entrada são feitas com IntersectionObserver e CSS (`src/components/ui/Reveal.tsx`) e respeitam `prefers-reduced-motion`.

## Como rodar

```bash
npm install
cp .env.example .env.local   # ajuste as variáveis
npm run dev                  # http://localhost:3000
```

| Script | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Servidor de produção (depois do build) |
| `npm run lint` | ESLint (regras do Next.js e de Core Web Vitals) |
| `npm run typecheck` | Verificação de tipos com TypeScript |
| `npm run preview` | Compila com OpenNext e roda no runtime do Cloudflare Workers (local) |
| `npm run deploy` | Compila e publica no Cloudflare Workers (requer login no Wrangler) |

## Hospedagem — Cloudflare Workers

O site roda no Cloudflare Workers com o adaptador [OpenNext](https://opennext.js.org/cloudflare). A configuração fica em `wrangler.jsonc`, onde o Worker se chama `siteinstitucional-vrcimob`, e em `open-next.config.ts`.

Para publicar automaticamente a cada merge no `main`, use os **Workers Builds**:

1. No painel da Cloudflare, abra **Workers & Pages → siteinstitucional-vrcimob → Settings → Builds** e conecte o repositório do GitHub, branch `main`.
2. **Build command:** `npx opennextjs-cloudflare build`
3. **Deploy command:** `npx wrangler deploy`
4. Em **Build variables and secrets**, defina `NEXT_PUBLIC_SITE_URL`. Se for usar o formulário, defina também `CONTACT_WEBHOOK_URL` (e `CONTACT_WEBHOOK_TOKEN`, se houver) como variáveis de runtime em **Settings → Variables and Secrets**, marcando o token como *Secret*.
5. Para o domínio próprio, vá em **Settings → Domains & Routes → Add → Custom domain**.

Se preferir publicar manualmente pelo terminal: `npx wrangler login` e depois `npm run deploy`.

## Estrutura

```
src/
├── app/                    # Rotas (App Router)
│   ├── page.tsx            # Home
│   ├── sobre/              # Sobre nós
│   ├── solucoes/           # Soluções (âncoras por serviço)
│   ├── contato/            # Contato + formulário
│   ├── api/contato/        # Endpoint do formulário (server-side)
│   ├── sitemap.ts, robots.ts, icon.svg, not-found.tsx, error.tsx
│   └── globals.css         # Tema / tokens de design
├── components/
│   ├── layout/             # Header (menu responsivo), Footer, Logo
│   ├── sections/           # Seções de página (Hero, CTA, Diferenciais…)
│   ├── contact/            # Formulário de contato
│   ├── icons/              # Ícones de redes sociais e WhatsApp
│   └── ui/                 # Button, Container, SectionHeading, Reveal…
├── config/site.ts          # ⚠️ Dados institucionais (fonte única)
├── data/                   # Conteúdo: soluções, diferenciais, missão/visão/valores
└── lib/                    # Validação, metadados, utilitários
```

## ⚠️ Informações pendentes (conteúdo provisório)

Os dados de contato em `src/config/site.ts` são **fictícios, apenas para demonstração** (marcados com `[EXEMPLO]`): CRECI `00000-J`, telefone `(11) 0000-0000`, WhatsApp, e-mail `contato@exemplo.com.br`, endereço "Rua Exemplo, 123", horário e links genéricos de redes sociais. Enquanto `isExampleData` for `true`, o rodapé exibe o aviso "Dados de contato ilustrativos (exemplo)".

**Antes de publicar:** substitua todos os campos `[EXEMPLO]` pelos dados oficiais e altere `isExampleData` para `false`. Um campo definido como `null` mostra o selo **"A definir"** ou esconde o elemento.

- [ ] Logotipo oficial. Hoje há um monograma provisório em `src/components/layout/Logo.tsx` e `src/app/icon.svg`
- [ ] Número do CRECI
- [ ] Telefone comercial
- [ ] WhatsApp (o botão só aparece quando o número for preenchido)
- [ ] E-mail comercial
- [ ] Endereço e horário de atendimento
- [ ] Redes sociais (Instagram, Facebook, LinkedIn, YouTube)
- [ ] Ano de fundação e marcos da história (página Sobre)
- [ ] Validar **visão e valores**, que são uma proposta inicial (`src/data/institutional.ts`). A missão foi tirada da descrição institucional
- [ ] Domínio definitivo (`NEXT_PUBLIC_SITE_URL`)
- [ ] Imagem de compartilhamento (Open Graph), quando houver identidade visual oficial

## Formulário de contato — integração necessária

O formulário (`/contato`) faz a validação no cliente e repete a mesma validação no servidor (`src/lib/contact-validation.ts`). **O envio não é simulado.**

- O endpoint `POST /api/contato` valida os dados e os encaminha por POST JSON para `CONTACT_WEBHOOK_URL`. Pode ser um CRM, uma automação (n8n, Make, Power Automate) ou uma função que envia e-mail.
- Se `CONTACT_WEBHOOK_URL` não estiver definida, o endpoint responde **503**. Nesse caso, o visitante vê um aviso de que o envio online ainda não está disponível e de que os dados não foram enviados nem armazenados.
- `CONTACT_WEBHOOK_TOKEN` é opcional e, se definido, vai no cabeçalho `Authorization: Bearer`. Configure-o como variável secreta no provedor de hospedagem e nunca o versione.

Formato enviado ao webhook:

```json
{ "name": "…", "email": "…", "company": "… | null", "message": "…", "consent": true, "source": "site-institucional", "submittedAt": "ISO-8601" }
```

Medidas de segurança e LGPD já implementadas:

- Consentimento explícito
- Honeypot anti-spam
- Limite de tamanho do corpo da requisição
- Rate limit simples em memória (por instância; em produção com várias instâncias, use um limitador distribuído ou o WAF do provedor)
- Timeout de 10 s na chamada ao webhook
- Dados pessoais fora dos logs
- Botão de envio desabilitado até o JavaScript carregar, para que os dados nunca acabem na URL

## Qualidade, acessibilidade e SEO

- HTML semântico, link "Pular para o conteúdo", foco visível, `aria-current` na navegação e breadcrumb nas páginas internas
- Menu móvel com `aria-expanded`, fecha com Esc e mantém o foco preso dentro do painel enquanto está aberto
- Formulário com `aria-invalid`, mensagens de erro ligadas aos campos e uma região `aria-live` para o status do envio
- Metadados por página (title, description, canonical, Open Graph, Twitter), `sitemap.xml`, `robots.txt` e JSON-LD `RealEstateAgent`
- Cabeçalhos de segurança configurados em `next.config.ts`. Uma CSP estrita com nonce pode ser adicionada quando houver scripts de terceiros definidos
