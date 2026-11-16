# SOS Estética — site vitrine

Next.js (App Router) + React + TypeScript + Tailwind CSS v4. Sem backend: conteúdo estático, agendamento via WhatsApp.

## Rodar

```bash
npm install
cp .env.example .env.local   # ajuste o WhatsApp e os links
npm run dev                  # http://localhost:8000
```

Produção: `npm run build && npm run start` (também na porta 8000). Checagem de tipos: `npm run typecheck`.

## Arquitetura em camadas

```
src/
├── app/            # Rotas, layout raiz, fontes e globals.css (tokens do design system)
├── config/         # site.ts (marca, contato, links) e media.ts (caminhos das mídias)
├── domain/         # Tipos do negócio (Procedure, Owner, ...), sem dependência de React
├── data/           # Conteúdo editável: procedimentos, condições, consulta, cortesias...
├── lib/            # Funções puras: cn, validação do nome, montagem da mensagem de WhatsApp
├── services/       # Casos de uso que juntam config + lib (links de agendamento, mapas)
├── hooks/          # useScrolled, useInView
└── components/
    ├── ui/         # Design system: Button, Chip, Modal, Section, SectionHeading, CheckList...
    ├── layout/     # Header, MobileMenu, Footer, WhatsAppFab
    ├── features/   # booking (modal + formulário), procedures (catálogo + card), results (slider)
    └── sections/   # Seções da página, que só compõem ui + features + data
```

Regra de dependência: `sections → features → ui → lib`, e `services → config + lib`. `domain` e `lib` não importam React nem componentes.

## Design system

Tokens em `src/app/globals.css` (`@theme`): `cream`, `blush`, `sand`, `caramel`, `rose`, `mauve`, `wine`, `wine-deep`, `gold`, `body`.
Fontes: Playfair Display (títulos) e Poppins (texto). Os valores de cor são estimados a partir do Instagram, então confira com a cliente.

## Como editar o conteúdo

- Procedimentos, durações e detalhes do modal: `src/data/procedures.ts`
- Condições tratadas: `src/data/conditions.ts` · Consulta: `src/data/consultation.ts`
- Cortesias: `src/data/courtesies.ts` · Produtos manipulados: `src/data/compounded.ts`
- Sócias: `src/data/owners.ts` · Antes e depois: `src/data/results.ts`
- Contato e links (WhatsApp, grupo VIP, artigo, catálogo): `.env.local` e `src/config/site.ts`

## Agendamento pelo WhatsApp

Cada procedimento abre um modal com detalhes. Lá a pessoa informa o nome e o botão abre o WhatsApp com a mensagem pronta:

> Olá, SOS Estética! Meu nome é {nome} e gostaria de agendar: {procedimento}. Quais horários vocês têm disponíveis?

O texto fica em `src/lib/whatsapp.ts`.

## Mídias

Veja `public/README.md`. O vídeo do topo é `public/videos/hero.mp4`.
